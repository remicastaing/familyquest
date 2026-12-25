/* L'Équipage — données : catalogues, familles, scénario du mode Récit, états de saut.
   Source : docs/conception/realisation/option-1-dossier.md (sections 3, 7, 8 et 9).
   Aucune donnée réelle : les familles sont fictives. */
(function (racine) {
  'use strict';

  /* ------------------------------------------------------------------ 9.1 Rôles */
  var roles = {
    vigie: { nom: 'Vigie', service: 'voit et fait voir', pouvoirs: ['dernier_appel', 'bien_vu'],
      privilege: 'choisit sa place en premier (table, canapé, banquette)',
      devoir: 'annonce le programme du jour au petit-déjeuner', rythme: 'jour' },
    gabier: { nom: 'Gabier', service: 'prête ses bras', pouvoirs: ['main_forte', 'tous_sur_le_pont'],
      privilege: 'réserve en premier sa manœuvre du jour',
      devoir: 'vérifie le soir que l\u2019entrée est dégagée', rythme: 'jour' },
    coq: { nom: 'Coq', service: 'réconforte', pouvoirs: ['ration_chaude', 'table_du_coq'],
      privilege: 'choisit un dîner par semaine dans la liste',
      devoir: 'annonce le menu, met l\u2019eau et le pain', rythme: 'jour' },
    barreur: { nom: 'Barreur', service: 'donne le tempo', pouvoirs: ['changement_d_amure', 'veille_prolongee'],
      privilege: 'choisit la musique (voiture, petit-déjeuner du samedi)',
      devoir: 'annonce « départ dans dix minutes » le matin', rythme: 'jour' },
    navigateur: { nom: 'Navigateur', service: 'trace la route', pouvoirs: ['echange_de_quarts', 'route_libre'],
      privilege: 'prépare les trois propositions d\u2019escale',
      devoir: 'reporte la position sur la carte au carré', rythme: 'semaine' }
  };
  var ordreRoles = ['vigie', 'gabier', 'coq', 'barreur', 'navigateur'];

  /* ------------------------------------------------------------------ 9.2 Pouvoirs */
  var pouvoirs = {
    dernier_appel: { nom: 'Dernier appel', cout: 1, cible: 'marin',
      texte: 'Un second coup de sifflet, amical. Après lui, la chose compte encore.' },
    bien_vu: { nom: 'Bien vu', cout: 3, cible: 'ligne',
      texte: 'Double les milles d\u2019une manœuvre faite par un autre aujourd\u2019hui.' },
    main_forte: { nom: 'Main-forte', cout: 3, cible: 'marin_manoeuvre',
      texte: 'Tu fais la manœuvre d\u2019un marin qui l\u2019accepte. Elle compte pour lui.' },
    tous_sur_le_pont: { nom: 'Tous sur le pont', cout: 4, cible: 'aucune',
      texte: 'Cinq minutes, tous les présents sur un même chantier : +10 milles.' },
    ration_chaude: { nom: 'Ration chaude', cout: 2, cible: 'marin',
      texte: 'Tu prépares une boisson ou un goûter à un marin. Il gagne 2 Souffle.' },
    table_du_coq: { nom: 'Table du coq', cout: 4, cible: 'aucune',
      texte: 'Ce soir, le dîner devient repas de bord : pique-nique au salon, bougies.' },
    changement_d_amure: { nom: 'Changement d\u2019amure', cout: 2, cible: 'marin_manoeuvre',
      texte: 'Tu reportes à demain, sans perte, la manœuvre d\u2019un autre.' },
    veille_prolongee: { nom: 'Veille prolongée', cout: 4, cible: 'marin',
      texte: 'Quinze minutes de plus avant l\u2019extinction des feux, pour un autre. Vendredi ou samedi.' },
    echange_de_quarts: { nom: 'Échange de quarts', cout: 2, cible: 'deux_marins',
      texte: 'Tu permutes les manœuvres de deux marins qui sont d\u2019accord.' },
    route_libre: { nom: 'Route libre', cout: 4, cible: 'aucune',
      texte: 'Tu fais écarter la carte Météo de la semaine. Le Bosco en tire une autre.' }
  };

  /* ------------------------------------------------------------------ 9.3 Postes (gestes proposés) */
  var gestes = [
    { id: 'G01', texte: 'Poste du matin : levé, habillé, dents, sac prêt à l\u2019heure', qui: '7 ans et plus', duree: '20 min' },
    { id: 'G02', texte: 'Poste du retour : goûter rangé, cartable vidé, devoirs faits avant le dîner', qui: '7 ans et plus', duree: '20 à 45 min' },
    { id: 'G03', texte: 'Poste du soir : douche, linge au panier, dents, lumière à l\u2019heure', qui: '7 ans et plus', duree: '20 min' },
    { id: 'G04', texte: 'Dix minutes assis au retour du travail avant toute tâche', qui: 'parent', duree: '10 min' },
    { id: 'G05', texte: 'Téléphone professionnel dans la cale de 18 h 30 à 20 h 30', qui: 'parent', duree: '—' },
    { id: 'G06', texte: 'Écran éteint à 22 h 30', qui: 'parent', duree: '—' },
    { id: 'G07', texte: 'Ses affaires rangées en rentrant (chaussures, veste, sacoche)', qui: 'parent', duree: '2 min' },
    { id: 'G08', texte: 'Liaison radio : appel à 19 h 30 quand on est en déplacement', qui: 'parent', duree: '5 min' },
    { id: 'G09', texte: 'Ne pas refaire derrière un marin : dire « à reprendre » ou laisser', qui: 'parent', duree: '—' },
    { id: 'G10', texte: '« Je ne change pas de cap tout seul » : aucune règle levée sans le carré', qui: 'parent', duree: '—' }
  ];

  /* ------------------------------------------------------------------ 9.4 Manœuvres — 5 milles chacune */
  function man(nom, taille, duree, phrase, court, accord, pasFaite) {
    return { nom: nom, taille: taille, duree: duree, phrase: phrase, court: court, accord: accord, pasFaite: pasFaite };
  }
  var manoeuvres = {
    M01: man('Mettre le couvert', 'S', '5 min', 'a mis le couvert', 'le couvert', 'm', 'Le couvert n\u2019a pas été mis.'),
    M02: man('Débarrasser la table et passer l\u2019éponge', 'S', '5 min', 'a débarrassé la table', 'la table à débarrasser', 'f', 'La table n\u2019a pas été débarrassée.'),
    M03: man('Ranger chaussures et manteaux de l\u2019entrée', 'S', '5 min', 'a rangé l\u2019entrée', 'l\u2019entrée', 'f', 'L\u2019entrée n\u2019a pas été rangée.'),
    M04: man('Arroser les plantes', 'S', '5 min', 'a arrosé les plantes', 'les plantes', 'fp', 'Les plantes n\u2019ont pas été arrosées.'),
    M05: man('Nourrir les animaux, changer l\u2019eau', 'S', '5 min', 'a nourri les animaux', 'les animaux', 'mp', 'Les animaux n\u2019ont pas été nourris.'),
    M06: man('Vider le lave-vaisselle', 'M', '8 min', 'a vidé le lave-vaisselle', 'le lave-vaisselle', 'm', 'Le lave-vaisselle n\u2019a pas été vidé.'),
    M07: man('Remplir et lancer le lave-vaisselle', 'M', '8 min', 'a lancé le lave-vaisselle', 'le lave-vaisselle à lancer', 'm', 'Le lave-vaisselle n\u2019a pas été lancé.'),
    M08: man('Plier et distribuer le linge', 'M', '10 min', 'a plié et distribué le linge', 'le linge', 'm', 'Le linge n\u2019a pas été plié.'),
    M09: man('Sortir les poubelles et rentrer les bacs', 'L', '10 min', 'a sorti les bacs', 'les bacs', 'mp', 'Les bacs n\u2019ont pas été sortis.'),
    M10: man('Passer l\u2019aspirateur dans une pièce commune', 'L', '15 min', 'a passé l\u2019aspirateur', 'l\u2019aspirateur', 'm', 'L\u2019aspirateur n\u2019a pas été passé.'),
    M11: man('Lancer une machine et l\u2019étendre', 'L', '15 min', 'a lancé et étendu une machine', 'la machine', 'f', 'La machine n\u2019a pas été lancée.'),
    M12: man('Nettoyer lavabo et miroir de la salle de bains', 'L', '10 min', 'a nettoyé le lavabo', 'le lavabo', 'm', 'Le lavabo n\u2019a pas été nettoyé.'),
    M13: man('Préparer un plat simple pour tous', 'L', '15 min', 'a préparé un plat pour tous', 'le plat pour tous', 'm', 'Le plat pour tous n\u2019a pas été préparé.'),
    M14: man('Préparer le dîner', 'XL', '30 min', 'a préparé le dîner', 'le dîner', 'm', 'Le dîner n\u2019a pas été préparé.'),
    M15: man('Faire les courses de la semaine', 'XL', '60 min', 'a fait les courses', 'les courses', 'fp', 'Les courses n\u2019ont pas été faites.'),
    M16: man('Lessive complète : lancer, étendre, plier', 'XL', '30 min', 'a fait la lessive', 'la lessive', 'f', 'La lessive n\u2019a pas été faite.'),
    M17: man('Papiers, rendez-vous, inscriptions', 'XL', '20 min', 'a fait les papiers', 'les papiers', 'mp', 'Les papiers n\u2019ont pas été faits.'),
    M18: man('Remettre la cuisine en ordre après le dîner', 'XL', '15 min', 'a remis la cuisine en ordre', 'la cuisine', 'f', 'La cuisine n\u2019a pas été remise en ordre.'),
    M19: man('Ménage à fond d\u2019une pièce', 'XL', '20 min', 'a fait une pièce à fond', 'la pièce à fond', 'f', 'La pièce n\u2019a pas été faite à fond.'),
    M20: man('Trajets d\u2019activités : conduire et ramener', 'XL', '30 min', 'a fait les trajets', 'les trajets', 'mp', 'Les trajets n\u2019ont pas été faits.')
  };
  manoeuvres.M18.ajout = manoeuvres.M19.ajout = manoeuvres.M20.ajout = 'ajout des Morel';

  /* ------------------------------------------------------------------ 9.5 Règlement de bord */
  var regles = {
    R1: { id: 'R1', texte: 'Un seul coup de sifflet par chose et par jour', qui: 'tous, parents d\u2019abord', reparation: 's\u2019excuser et laisser faire', origine: 'defaut', amendements: [] },
    R2: { id: 'R2', texte: 'Pas d\u2019écran à table, téléphones dans la cale', qui: 'tous', reparation: 'téléphone dans la cale jusqu\u2019au lendemain soir', origine: 'defaut', amendements: [] },
    R3: { id: 'R3', texte: 'La console s\u2019arrête au sablier', qui: 'enfants ; parents pour leurs séries', reparation: 'minutes en trop rendues le lendemain, une pour une', origine: 'defaut', amendements: [] },
    R4: { id: 'R4', texte: 'Ni coups ni insultes : on demande la trêve', qui: 'tous', reparation: 'rituel de paix, puis une manœuvre à deux', origine: 'defaut', amendements: [] },
    R5: { id: 'R5', texte: 'On frappe avant d\u2019entrer dans une cabine', qui: 'tous', reparation: 's\u2019excuser, ressortir, frapper', origine: 'enfants (Hugo)', amendements: [] },
    R6: { id: 'R6', texte: 'On ne change le Règlement qu\u2019au carré', qui: 'parents', reparation: 'le dire au point du soir et porter la proposition au carré', origine: 'constitutive', amendements: [] },
    R7: { id: 'R7', texte: 'La nuit, les téléphones dorment dans la cale', qui: 'tous', reparation: 'téléphone dans la cale dès le dîner, le lendemain', origine: 'carre', amendements: [] }
  };

  /* ------------------------------------------------------------------ 9.6 Mercis proposés par la dictée simulée */
  var mercisExemples = [
    'Pour l\u2019aide aux devoirs.',
    'Pour m\u2019avoir consolé.',
    'Pour le jeu, quand je m\u2019ennuyais.',
    'Pour m\u2019avoir prêté ses affaires sans que je demande.',
    'Pour le verre d\u2019eau et la couverture.',
    'Pour avoir fait ma manœuvre, sans pouvoir et sans le dire.',
    'Pour s\u2019être excusé après s\u2019être emporté.'
  ];
  var initiativesExemples = [
    'J\u2019ai vu que le courrier était par terre, alors je l\u2019ai mis sur le buffet.',
    'J\u2019ai vu que la poubelle du salon débordait, alors je l\u2019ai vidée.',
    'J\u2019ai vu que le vélo était resté dehors, alors je l\u2019ai rentré.'
  ];

  /* ------------------------------------------------------------------ 9.7 Permissions */
  var permissions = {
    premier_servi: { nom: 'Premier servi à un repas', cout: 1 },
    musique_trajet: { nom: 'Choisir la musique d\u2019un trajet', cout: 2, note: 'prime, pour ce trajet, sur le privilège du Barreur' },
    quart_d_heure_de_rab: { nom: 'Quart d\u2019heure de rab : coucher retardé de 15 min', cout: 4, jours: [4, 5], contrainte: 'vendredi ou samedi seulement', coucher: true },
    console_en_plus: { nom: 'Quinze minutes de console en plus', cout: 4, jours: [5, 6], contrainte: 'samedi ou dimanche seulement', uneParSemaine: true },
    grasse_matinee: { nom: 'Grasse matinée : pas de poste du matin', cout: 4, grasseMatinee: true, contrainte: 'pour un samedi ou un dimanche de la semaine' },
    film: { nom: 'Choisir le film de la soirée', cout: 5 },
    diner_au_choix: { nom: 'Dîner de son choix dans la liste', cout: 5 },
    heure_tranquille: { nom: 'Une heure tranquille : personne ne me demande rien', cout: 6, note: 'parents compris' },
    petit_dejeuner_au_lit: { nom: 'Petit-déjeuner au lit le dimanche, servi par un volontaire', cout: 6, volontaire: true },
    soiree_libre: { nom: 'Soirée libre : les autres tiennent la maison', cout: 8, adulte: true, contrainte: 'réservée aux adultes' },
    copain_a_dormir: { nom: 'Inviter un copain à dormir', cout: 10, enfant: true, aVoir: 'Copain à dormir : fixer la date.', contrainte: 'réservée aux enfants' }
  };
  var ordrePermissions = ['premier_servi', 'musique_trajet', 'quart_d_heure_de_rab', 'console_en_plus', 'grasse_matinee', 'film', 'diner_au_choix', 'heure_tranquille', 'petit_dejeuner_au_lit', 'soiree_libre', 'copain_a_dormir'];

  /* ------------------------------------------------------------------ 9.8 Le paquet Météo */
  var meteo = {
    calme_plat: { nom: 'Calme plat', texte: 'Un soir sans écran pour personne après 18 h. On sort un jeu.', jour: 'libre', moment: 'soir' },
    vent_arriere: { nom: 'Vent arrière', texte: 'Un jour, chaque manœuvre vaut 10 milles.', jour: 'libre', moment: 'jour', milles: true },
    brume: { nom: 'Brume', texte: 'Un dîner entier en chuchotant.', jour: 'libre', moment: 'soir' },
    quart_inverse: { nom: 'Quart inversé', texte: 'Un jour, parents et enfants échangent leurs manœuvres de fond.', jour: 'libre', moment: 'jour' },
    avarie_de_cambuse: { nom: 'Avarie de cambuse', texte: 'Les enfants composent un dîner avec ce qu\u2019il y a.', jour: 'libre', moment: 'soir' },
    dauphins: { nom: 'Dauphins à l\u2019étrave', texte: 'Rien à faire : dessert pour tous mardi.', jour: 1, moment: 'jour' },
    courrier_du_bord: { nom: 'Courrier du bord', texte: 'Chacun écrit un mot à un marin ; lecture au carré.', jour: 'semaine' },
    homme_a_la_mer: { nom: 'Homme à la mer (exercice)', texte: 'Au signal du Bosco, tous sur un chantier cinq minutes : +10 milles.', jour: 'signal', milles: true, signal: 10 },
    petole: { nom: 'Pétole', texte: 'Mercredi sans quart ; le bateau dérive seul de 20 milles.', jour: 2, moment: 'jour', milles: true },
    visite_au_port: { nom: 'Visite au port', texte: 'On invite quelqu\u2019un à dîner ; les marins lui expliquent le bord.', jour: 'libre', moment: 'soir' },
    silence_radio: { nom: 'Silence radio', texte: 'Un soir, les parents n\u2019ont droit à aucun coup de sifflet.', jour: 'libre', moment: 'soir' },
    carte_blanche: { nom: 'Carte blanche', texte: 'Le Bosco invente l\u2019événement ; l\u2019équipage l\u2019approuve.', jour: 'libre', moment: 'jour', texteLibre: true },
    /* Quatre cartes écrites par l'équipage à la traversée 2 (dossier). */
    banc_de_cachalots: { nom: 'Banc de cachalots', texte: 'Un soir, on éteint tout et on écoute un disque en entier.', jour: 'libre', moment: 'soir', ecrite: true },
    quart_de_nuit: { nom: 'Quart de nuit', texte: 'Un dîner aux bougies, toutes lumières éteintes.', jour: 'libre', moment: 'soir', ecrite: true },
    escale_technique: { nom: 'Escale technique', texte: 'Samedi, on répare ensemble quelque chose qui traîne : +10 milles.', jour: 5, moment: 'jour', milles: true, signal: 10, ecrite: true },
    vent_debout: { nom: 'Vent debout', texte: 'Un jour, on fait tout à l\u2019envers : le dessert d\u2019abord.', jour: 'libre', moment: 'jour', ecrite: true }
  };
  var paquetDefaut = ['brume', 'calme_plat', 'vent_arriere', 'courrier_du_bord', 'homme_a_la_mer', 'dauphins', 'silence_radio', 'petole', 'quart_inverse', 'avarie_de_cambuse', 'visite_au_port', 'carte_blanche'];
  var paquetTraversee2 = ['banc_de_cachalots', 'quart_de_nuit', 'vent_arriere', 'dauphins', 'vent_debout', 'calme_plat', 'escale_technique', 'homme_a_la_mer', 'silence_radio', 'petole', 'quart_inverse', 'carte_blanche'];

  /* ------------------------------------------------------------------ 9.9 Escales, défis, caps */
  var escales = {
    E01: 'Tournoi de console à quatre, parents inclus',
    E02: 'Film choisi ensemble',
    E03: 'Soirée crêpes',
    E04: 'Grand jeu de société',
    E05: 'Dîner du port : on cuisine un plat du pays de l\u2019escale',
    E06: 'Bivouac dans le salon',
    E07: 'Balade à vélo et goûter dehors',
    E08: 'Piscine',
    E09: 'Soirée cartes et bougies',
    E10: 'Grande escale de fin de traversée : une demi-journée (mer, patinoire ou randonnée)'
  };
  var defis = {
    D01: 'Vider le garage pour y installer une table de ping-pong',
    D02: 'Un repas complet cuisiné par les enfants pour les grands-parents',
    D03: 'Tout le monde sait lancer une machine',
    D04: 'Un potager en bacs',
    D05: 'L\u2019album photo de l\u2019année'
  };
  var caps = {
    C01: 'Être prêt le matin sans coup de sifflet',
    C02: 'Cuire des pâtes seul',
    C03: 'Cuisiner le dîner du samedi',
    C04: 'Être rentré pour le dîner du vendredi',
    C05: 'Ne plus repasser derrière les enfants',
    C06: 'Laisser faire, même quand c\u2019est plus lent'
  };

  /* ------------------------------------------------------------------ 9.10 Routes
     Chaque point nommé est une escale ; « via » = points de passage dessinés avant lui. */
  function pt(id, nom, lon, lat, via) { return { id: id, nom: nom, lon: lon, lat: lat, via: via || [] }; }
  var routes = {
    1: { numero: 1, nom: 'Cap sur l\u2019Islande', carte: 'detail_nord', de: 'Saint-Malo', a: 'Reykjavik', points: [
      pt('saint_malo', 'Saint-Malo', -2.02, 48.65),
      pt('ouessant', 'Ouessant', -5.13, 48.47, [[-2.6, 48.95], [-3.6, 49.0], [-4.6, 48.8]]),
      pt('scilly', 'îles Scilly', -6.30, 49.92),
      pt('cork', 'Cork', -8.27, 51.78),
      pt('hebrides', 'Hébrides', -7.49, 56.95, [[-9.9, 51.3], [-10.9, 52.2], [-10.8, 54.3], [-9.0, 55.6]]),
      pt('feroe', 'Féroé', -6.55, 62.0, [[-8.1, 57.4], [-7.6, 58.6], [-6.3, 61.3]]),
      pt('reykjavik', 'Reykjavik', -21.95, 64.15, [[-6.2, 62.5], [-10.0, 63.1], [-16.0, 63.1], [-20.5, 63.0], [-23.0, 63.6], [-22.7, 64.1]])
    ] },
    2: { numero: 2, nom: 'Les cachalots', carte: 'atlantique', de: 'Reykjavik', a: 'Horta', points: [
      pt('reykjavik', 'Reykjavik', -21.95, 64.15),
      pt('vestmann', 'îles Vestmann', -20.3, 63.3, [[-22.9, 63.6]]),
      pt('rockall', 'Rockall', -13.7, 57.6),
      pt('porcupine', 'banc de Porcupine', -13.9, 53.3),
      pt('point_cachalot', 'Point Cachalot', -20.0, 46.0),
      pt('flores', 'Flores', -31.2, 39.45),
      pt('horta', 'Horta', -28.63, 38.53)
    ] },
    3: { numero: 3, nom: 'Les alizés', carte: 'atlantique', de: 'Horta', a: 'Dakar', points: [
      pt('horta', 'Horta', -28.63, 38.53),
      pt('ponta_delgada', 'Ponta Delgada', -25.67, 37.74),
      pt('funchal', 'Madère', -16.91, 32.65),
      pt('las_palmas', 'Las Palmas', -15.43, 28.13),
      pt('dakhla', 'Dakhla', -16.4, 23.7),
      pt('cap_blanc', 'cap Blanc', -17.3, 20.9),
      pt('dakar', 'Dakar', -17.7, 14.7)
    ] },
    4: { numero: 4, nom: 'Le Grand Sud', carte: 'atlantique', de: 'Dakar', a: 'cap Horn', points: [
      pt('dakar', 'Dakar', -17.7, 14.7),
      pt('mindelo', 'Mindelo', -24.98, 16.89),
      pt('fernando', 'Fernando de Noronha', -32.42, -3.85),
      pt('salvador', 'Salvador de Bahia', -38.3, -13.0),
      pt('rio', 'Rio de Janeiro', -43.1, -23.1, [[-37.5, -18.0], [-40.5, -23.5]]),
      pt('mar_del_plata', 'Mar del Plata', -57.3, -38.1, [[-45.5, -27.5], [-53.0, -36.0]]),
      pt('cap_horn', 'cap Horn', -67.27, -56.0, [[-60.0, -45.0], [-63.5, -53.5], [-65.0, -55.6]])
    ] },
    5: { numero: 5, nom: 'Le retour', carte: 'atlantique', de: 'cap Horn', a: 'Saint-Malo', points: [
      pt('cap_horn', 'cap Horn', -67.27, -56.0),
      pt('malouines', 'îles Malouines', -57.8, -51.7),
      pt('tristan', 'Tristan da Cunha', -12.28, -37.11),
      pt('sainte_helene', 'Sainte-Hélène', -5.7, -15.97),
      pt('praia', 'Cap-Vert', -23.5, 14.93),
      pt('horta', 'Açores', -28.63, 38.53),
      pt('saint_malo', 'Saint-Malo', -2.02, 48.65, [[-10.0, 46.5], [-5.5, 48.6], [-3.0, 49.1]])
    ] }
  };

  /* ------------------------------------------------------------------ 9.11 Calendrier simulé (dossier, zone B) */
  var calendrier = [
    { periode: 'Armement', dates: 'dimanche 3 janvier 2027', etape: null },
    { periode: 'Traversée 1 — Cap sur l\u2019Islande', dates: '4 janvier – 14 février', etape: 1, traversee: 1 },
    { periode: 'Relâche, vacances d\u2019hiver', dates: '15 février – 7 mars', etape: null },
    { periode: 'Traversée 2 — Les cachalots', dates: '8 mars – 9 mai', etape: 2, traversee: 2, note: 'étape 3 dès le 14 mars, par allègement anticipé' },
    { periode: 'Traversée 3 — Les alizés', dates: '10 mai – 20 juin', etape: 3, traversee: 3 },
    { periode: 'Grand carénage', dates: '28 juin – 5 septembre', etape: null },
    { periode: 'Traversée 4 — Le Grand Sud', dates: '6 septembre – 17 octobre', etape: 4, traversee: 4 },
    { periode: 'Vacances', dates: '18 octobre – 7 novembre', etape: null },
    { periode: 'Traversée 5 — Le retour', dates: '8 novembre – 19 décembre', etape: 5, traversee: 5 },
    { periode: 'Désarmement', dates: 'dimanche 19 décembre 2027', etape: 6 }
  ];
  var relachesDeLAnnee = [
    { du: '2027-02-15', au: '2027-03-07', motif: 'relâche, puis vacances d\u2019hiver' },
    { du: '2027-04-17', au: '2027-05-02', motif: 'vacances de printemps' },
    { du: '2027-06-21', au: '2027-06-27', motif: 'relâche avant l\u2019été' },
    { du: '2027-10-18', au: '2027-11-07', motif: 'vacances d\u2019automne' }
  ];

  /* ------------------------------------------------------------------ 9.12 Étapes d'effacement */
  var effacement = [
    null,
    { etape: 1, nom: 'Règles complètes', prevue: 'traversée 1', poste: 'trois touches par jour', quart: 'une touche par manœuvre', souffle: '+1 par bloc', pouvoirs: 'payés en Souffle', tablette: 'tous les jours' },
    { etape: 2, nom: 'Postes à la semaine', prevue: 'traversée 2', poste: 'coté au carré : 3, 2 ou 1 par bloc', quart: 'inchangé', souffle: '3 à 9 par semaine', pouvoirs: 'inchangés', tablette: 'tous les jours' },
    { etape: 3, nom: 'Une touche par jour', prevue: 'traversée 3', poste: 'plus de cote', quart: 'un verdict par jour : 10, 5 ou 0 mille par marin présent', souffle: '+6 le lundi', pouvoirs: 'inchangés', tablette: 'une fois par jour' },
    { etape: 4, nom: 'Tablette du dimanche', prevue: 'traversée 4', poste: '—', quart: 'l\u2019étape, jugée au carré', souffle: '+6 le lundi, pour les permissions', pouvoirs: 'trois cartons par semaine', tablette: 'le dimanche' },
    { etape: 5, nom: 'Sans instruments', prevue: 'traversée 5', poste: '—', quart: 'plus de milles ; position à l\u2019estime', souffle: 'plus de Souffle', pouvoirs: 'sur parole', tablette: 'le dimanche' },
    { etape: 6, nom: 'Désarmé, mode journal', prevue: 'à partir du dernier carré', poste: '—', quart: '—', souffle: '—', pouvoirs: '—', tablette: 'à volonté, pour lire' }
  ];

  /* ------------------------------------------------------------------ 9.13 Messages d'erreur */
  var erreurs = {
    ERR_SOUFFLE: 'Il te manque [n] Souffle.',
    ERR_PAS_TON_POUVOIR: 'Ce pouvoir n\u2019est pas à ton rôle cette semaine.',
    ERR_POUR_SOI: 'Un pouvoir ne sert jamais son seul porteur.',
    ERR_DEJA_FAIT: 'Déjà fait aujourd\u2019hui.',
    ERR_SOUS_TA_TAILLE: 'Sous ta taille : laisse-la aux plus petits.',
    ERR_RESERVEE: 'C\u2019est la manœuvre de fond de [Prénom].',
    ERR_UNE_PAR_JOUR: 'Une seule initiative par jour.',
    ERR_PAVILLON_DEJA: 'Ton pavillon gris de la semaine est déjà hissé.',
    ERR_PAVILLON_HISSE: 'Pavillon gris : ton quart n\u2019est pas dû aujourd\u2019hui.',
    ERR_ABSENT: '[Prénom] n\u2019est pas à bord aujourd\u2019hui.',
    ERR_PAS_DU: 'Ce bloc n\u2019est pas dû aujourd\u2019hui.',
    ERR_MERCI_A_SOI: 'On ne s\u2019écrit pas un merci à soi-même.',
    ERR_PAS_LE_BOSCO: 'C\u2019est au Bosco de la semaine.',
    ERR_HORS_CARRE: 'Le Règlement ne se change qu\u2019au carré.',
    ERR_FOND_TENU: 'C\u2019est la manœuvre de fond de [Prénom] : elle reste au tableau.',
    ERR_FOND_PRIS: '[Prénom] a déjà choisi cette manœuvre.',
    ERR_MOUILLAGE: 'Le bateau est au mouillage. Levez l\u2019ancre d\u2019abord.',
    ERR_PETOLE: 'Pétole : pas de quart aujourd\u2019hui.',
    ERR_PAS_LE_JOUR: 'Pas aujourd\u2019hui : [contrainte].',
    ERR_BIEN_VU: 'Cette manœuvre a été « bien vue » : on ne la reprend pas.',
    ERR_CLOS: 'Le point du soir est clos. À demain.',
    ERR_ETAPE: 'Cela ne se compte plus à cette étape.',
    ERR_EFFECTIF: 'Plus de cinq porteurs de rôle : non prévu.',
    ERR_ADULTE: 'L\u2019Armement s\u2019ouvre avec un adulte.',
    /* Codes ajoutés par le démonstrateur, dans le même ton (voir README). */
    ERR_RELACHE: 'Relâche : rien ne se gagne, rien ne se perd.',
    ERR_CARENAGE: 'Grand carénage. Aucun jeu jusqu\u2019en septembre.',
    ERR_DESARME: 'Le bateau est désarmé : le Livre se lit, il ne compte plus.',
    ERR_INCONNU: 'Le Livre de bord ne connaît pas cela.',
    ERR_PAS_TA_MANOEUVRE: 'Ce n\u2019est pas ta manœuvre de fond aujourd\u2019hui.',
    ERR_LAISSEE: 'Tu l\u2019as laissé filer : elle est aux autres pour aujourd\u2019hui.',
    ERR_UNE_DU_JOUR: 'Une seule manœuvre du jour. Le reste est une initiative.',
    ERR_ORPHELINE: 'Elle est orpheline : qui la prend marque une initiative.',
    ERR_HORS_TABLEAU: 'Cette manœuvre n\u2019est pas au tableau du bord.',
    ERR_PAS_TA_LIGNE: 'Seul son auteur peut défaire une ligne, le jour même.',
    ERR_TA_LIGNE: 'C\u2019est ta propre ligne : aux autres d\u2019en juger.',
    ERR_LIGNE: 'Cette ligne ne s\u2019y prête pas.',
    ERR_PAS_DE_CARTE: 'Aucune carte Météo à écarter.',
    ERR_CARTE_DEJA: 'La carte de la semaine est déjà tirée.',
    ERR_ROUTE_LIBRE: 'Route libre : une fois par semaine, le lundi, avant le point du soir.',
    ERR_CIBLE: 'Il faut désigner un marin présent à bord.',
    ERR_PAS_DUE: 'Cette manœuvre n\u2019est pas due aujourd\u2019hui, ou elle est déjà faite.',
    ERR_DEJA_REPORTEE: 'Un seul report par manœuvre.',
    ERR_SEUL_A_BORD: 'Il faut être au moins deux à bord.',
    ERR_DEJA_SERVI: '[Prénom] a déjà eu sa ration aujourd\u2019hui.',
    ERR_COUCHER: 'Déjà quinze minutes de plus ce soir : pas davantage.',
    ERR_UNE_PAR_SEMAINE: 'Une fois par semaine.',
    ERR_ENFANT: 'Réservé aux enfants du bord.',
    ERR_PARENT: 'Réservé aux adultes du bord.',
    ERR_PERMISSIONS: 'Ce bord a supprimé les permissions.',
    ERR_TEXTE: 'Il faut quelques mots, 140 caractères au plus.',
    ERR_REGLE: 'Cette règle n\u2019est pas au Règlement de bord.',
    ERR_BRECHE: 'Cette brèche est déjà refermée, ou n\u2019existe pas.',
    ERR_PROPOSITION: 'Réparer par la règle constitutive, c\u2019est porter une proposition au carré : écris-la.',
    ERR_R6: 'La règle constitutive ne se retire ni ne s\u2019amende.',
    ERR_SIX_REGLES: 'Six règles au plus, sans compter la règle constitutive.',
    ERR_CARRE_FERME: 'Cela se décide au carré.',
    ERR_PAS_LE_NAVIGATEUR: 'C\u2019est au Navigateur de reporter la position.',
    ERR_DEVOIR: 'Pas de position reportée, pas de propositions : le Bosco propose.',
    ERR_TROIS_PROPOSITIONS: 'Il faut trois propositions différentes.',
    ERR_ESCALE: 'Cette escale n\u2019est pas encore due.',
    ERR_TAILLE_FOND: 'Plus d\u2019une taille en dessous : le carré ne l\u2019accepte pas.',
    ERR_PAS_AU_MOUILLAGE: 'Le bateau n\u2019est pas au mouillage.',
    ERR_VERDICT: 'Il faut d\u2019abord juger la journée : belle, moyenne ou en panne.',
    ERR_BREVET: 'Le brevet d\u2019officier se remet à 11 ans, par un adulte.',
    ERR_TETE_A_TETE: 'Tête-à-tête déjà pris pendant cette traversée.',
    ERR_ROLE: 'Nul ne garde le même rôle deux traversées de suite.',
    ERR_CARTONS: 'Plus de carton de pouvoir cette semaine.',
    ERR_CONTRESIGNE: 'La contresignature revient à un adulte désigné, sur une ligne en attente.',
    ERR_DIMANCHE: 'La tablette dort. Tout se joue sur le liège et les cartons. À dimanche.',
    ERR_JOUR: 'Ce jour-là n\u2019est pas ouvert à la saisie.',
    ERR_MAIN_FORTE: 'Trop grande pour toi : prends au tableau une manœuvre libre à ta taille, elle comptera à la place.'
  };

  /* ------------------------------------------------------------------ Familles */
  function bloc(id, nom, gestesDuBloc, weekend, absence) {
    return { id: id, nom: nom, gestes: gestesDuBloc, weekend: !!weekend, absence: !!absence };
  }
  function marin(id, prenom, naissance, adulte, signal, role, fond, cap, blocs) {
    return { id: id, prenom: prenom, naissance: naissance, adulte: adulte, statut: 'marin', taille: null,
      pavillonSignal: signal, role: role, souffle: 5, blocs: blocs, fond: fond, fondExceptions: {},
      galons: [], brevetOfficier: false, capPersonnel: { id: cap, tenu: false },
      teteATeteUtilise: false, navigationAVueJusquAu: null, cartesPouvoir: 0 };
  }
  var tableauMorel = ['M01', 'M02', 'M03', 'M04', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19', 'M20'];

  var morel = {
    id: 'morel', nom: 'Morel',
    bateau: { nom: 'Le Narval', portAttache: 'Saint-Malo' },
    date: '2027-01-03', premierLundi: '2027-01-04', effacement: 1,
    membres: [
      marin('sacha', 'Sacha', '2018-09-12', false, 'S', 'gabier', 'M01', 'C01', [
        bloc('matin', 'Poste du matin', ['levé', 'habillé', 'dents', 'sac prêt à 7 h 40'], true),
        bloc('retour', 'Poste du retour', ['goûter rangé', 'cartable vidé', 'devoirs faits avant le dîner'], false),
        bloc('soir', 'Poste du soir', ['douche', 'linge au panier', 'dents', 'lumière à 20 h 30'], true)]),
      marin('hugo', 'Hugo', '2015-11-20', false, 'H', 'navigateur', 'M06', 'C03', [
        bloc('matin', 'Poste du matin', ['levé', 'habillé', 'dents', 'sac prêt à 7 h 45'], true),
        bloc('retour', 'Poste du retour', ['goûter rangé', 'cartable vidé', 'devoirs faits avant le dîner'], false),
        bloc('soir', 'Poste du soir', ['douche', 'linge au panier', 'dents', 'lumière à 21 h 15'], true)]),
      marin('claire', 'Claire', '1985-04-02', true, 'C', 'barreur', 'M16', 'C05', [
        bloc('journee', 'Poste de la journée', ['ne pas refaire derrière un marin — dire « à reprendre » ou laisser'], true),
        bloc('retour', 'Poste du retour', ['dix minutes assise en rentrant, avant toute tâche'], false),
        bloc('soir', 'Poste du soir', ['écran éteint à 22 h 30'], true)]),
      marin('julien', 'Julien', '1983-06-17', true, 'J', 'coq', 'M14', 'C04', [
        bloc('journee', 'Poste de la journée', ['« je ne change pas de cap tout seul »'], true),
        bloc('retour', 'Poste du retour', ['mes affaires rangées en rentrant (chaussures, veste, sacoche)'], false),
        bloc('soir', 'Poste du soir', ['téléphone professionnel dans la cale de 18 h 30 à 20 h 30', 'en déplacement : liaison radio à 19 h 30'], true, true)])
    ],
    reglages: {
      milleParManoeuvre: 5, milleParJourDeMarin: 8, souffleDepart: 5, soufflePlafond: 10,
      etapesParTraversee: 6, console: { semaine: 30, weekend: 60 },
      carre: { jour: 6, heure: '18:00' }, pointDuSoir: 'fin du dîner',
      permissionsActives: true, contresignataires: ['claire', 'julien'], mouillageSiAbsent: [],
      tableau: tableauMorel
    },
    presence: {
      semaineType: { julien: [true, false, false, true, true, true, true] },
      exceptions: [],
      relaches: [relachesDeLAnnee[0]]
    },
    traversee: { numero: 1, debut: '2027-01-04', ordreChoix: ['hugo', 'sacha', 'claire', 'julien'], defi: 'D01' },
    bosco: 'sacha', roleVacant: 'vigie',
    reglement: ['R1', 'R2', 'R3', 'R4', 'R5', 'R6'],
    premiereEscale: { propositions: ['E02', 'E03', 'E01'], choix: 'E01' },
    paquet: paquetDefaut
  };

  /* 9.15 — Le Poulpe (lot 2, mode Libre seulement) */
  var tomAbsent = [true, true, true, true, true, true, true, true, true, true, true, true, false, false];
  var garnier = {
    id: 'garnier', nom: 'Garnier',
    bateau: { nom: 'Le Poulpe', portAttache: 'Saint-Malo' },
    date: '2027-01-03', premierLundi: '2027-01-04', effacement: 2,
    membres: [
      (function () {
        var m = marin('tom', 'Tom', '2017-05-30', false, 'T', ['gabier', 'navigateur'], 'M01', 'C02', [
          bloc('matin', 'Poste du matin', ['levé', 'habillé', 'dents', 'sac prêt à 8 h'], true),
          bloc('retour', 'Poste du retour', ['goûter rangé', 'cartable vidé', 'devoirs faits avant le dîner'], false),
          bloc('soir', 'Poste du soir', ['douche', 'linge au panier', 'dents', 'lumière à 21 h'], true)]);
        return m;
      })(),
      marin('elodie', 'Élodie', '1990-08-14', true, 'E', ['coq', 'barreur'], 'M14', 'C06', [
        bloc('journee', 'Poste de la journée', ['ne pas refaire derrière un marin'], true),
        bloc('retour', 'Poste du retour', ['dix minutes assise en rentrant'], false),
        bloc('soir', 'Poste du soir', ['écran éteint à 22 h 30'], true)])
    ],
    reglages: {
      milleParManoeuvre: 5, milleParJourDeMarin: 8, souffleDepart: 5, soufflePlafond: 10,
      etapesParTraversee: 6, console: { semaine: 30, weekend: 60 },
      carre: { jour: 6, heure: '18:00' }, pointDuSoir: 'trente secondes, en fin de dîner',
      permissionsActives: true, contresignataires: ['elodie'], mouillageSiAbsent: ['tom'],
      tableau: ['M01', 'M02', 'M03', 'M04', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17'],
      tiers: 'Mamie Jo'
    },
    presence: { semaineType: { tom: tomAbsent }, exceptions: [], relaches: [relachesDeLAnnee[0]] },
    traversee: { numero: 1, debut: '2027-01-04', ordreChoix: ['tom', 'elodie'], defi: 'D03' },
    bosco: 'tom', roleVacant: 'vigie',
    reglement: ['R1', 'R2', 'R4', 'R5', 'R6'],
    premiereEscale: { propositions: ['E06', 'E03', 'E04'], choix: 'E06' },
    paquet: paquetDefaut
  };

  /* 9.14 — Modèles de présence des cinq familles (pour le calcul de l'étape). */
  function simple(id, statut) { return { id: id, statut: statut || 'marin' }; }
  var semaineSurDeux = [true, true, true, true, true, true, true, false, false, false, false, false, false, false];
  var modeles = {
    morel: { etape: 210, joursDeMarin: 26, membres: morel.membres, presence: morel.presence, reglages: morel.reglages },
    garnier: { etape: 100, joursDeMarin: 12, membres: garnier.membres, presence: garnier.presence, reglages: garnier.reglages },
    benali_rousseau: { etape: 220, joursDeMarin: 28,
      membres: [simple('p1'), simple('p2'), simple('e1'), simple('noe')], presence: { semaineType: {} }, reglages: {} },
    lefevre: { etape: 250, joursDeMarin: 31.5,
      membres: [simple('p1'), simple('p2'), simple('lena'), simple('e2'), simple('zoe', 'mousse')], presence: { semaineType: {} }, reglages: {} },
    petit_diallo: { etape: 220, joursDeMarin: 28,
      membres: [simple('sophie'), simple('karim'), simple('e1'), simple('jules'), simple('emma')],
      presence: { semaineType: { jules: semaineSurDeux, emma: semaineSurDeux } }, reglages: {} }
  };
  var reglagesParFamille = [
    { reglage: 'Jours de marin', valeurs: ['26', '14 et 10, moyenne 12', '28', '31,5 (Zoé, mousse)', '35 et 21, moyenne 28'] },
    { reglage: 'Étape', valeurs: ['210', '100', '220', '250', '220'] },
    { reglage: 'Porteurs de rôle', valeurs: ['4 ; le Bosco tient le cinquième', '2 ; deux rôles chacun', '4', '4 et une mousse', '5'] },
    { reglage: 'Étape d\u2019effacement de départ', valeurs: ['1', '2', '1', '3', '1'] },
    { reglage: 'Permissions', valeurs: ['actives', 'actives', 'supprimées', 'actives', 'actives'] }
  ];

  /* ------------------------------------------------------------------ 7. Scénario du mode Récit (34 pas) */
  var JOUR = { type: 'passer_au_jour_suivant' };
  function m(par, manoeuvre, genre, texte) {
    var e = { type: 'declarer_manoeuvre', par: par, genre: genre };
    if (manoeuvre) { e.manoeuvre = manoeuvre; }
    if (texte) { e.texte = texte; }
    return e;
  }
  function blocs(par) {
    var liste = [];
    for (var i = 1; i < arguments.length; i++) { liste.push({ type: 'declarer_bloc', par: par, bloc: arguments[i] }); }
    return liste;
  }
  function pouvoir(par, id, plus) {
    var e = { type: 'lancer_pouvoir', par: par, pouvoir: id };
    for (var k in (plus || {})) { e[k] = plus[k]; }
    return e;
  }
  function merci(de, a, texte, jour) {
    var e = { type: 'ecrire_merci', de: de, a: a, texte: texte };
    if (jour) { e.jour = jour; }
    return e;
  }
  function clore(par) { return { type: 'clore_point_du_soir', par: par }; }
  function plat() { return Array.prototype.concat.apply([], arguments); }

  var VEILLE = 'Veille de retour : un quart d\u2019heure de console en plus le soir où Julien rentre, si le poste du retour est tenu.';

  var recit = [
    { n: 1, date: '2027-01-03', ecran: 'carte', acteur: null, titre: 'J0 — l\u2019armement',
      legende: 'Quarante-cinq minutes autour de la tablette : le bateau s\u2019appellera Le Narval et, parce que Sacha a perdu au dé, c\u2019est lui qui choisit la destination. Six étapes de 210 milles : Julien est absent deux jours par semaine, soit 26 jours de marin.',
      replique: '— L\u2019Islande. Y a des volcans.', evenements: [] },
    { n: 2, date: '2027-01-03', ecran: 'pont', acteur: null, titre: 'J0 — les rôles',
      legende: 'Hugo prend Navigateur, Sacha Gabier, Claire Barreur, Julien hérite de Coq ; Sacha, le plus jeune, est le premier Bosco et tient la Vigie. Chacun part avec 5 Souffle.',
      replique: '— Dans un tableau d\u2019étoiles, je ne risque rien. Là, si je te répète deux fois la même chose, c\u2019est moi qui ouvre une brèche.', evenements: [] },

    { n: 3, date: '2027-01-04', ecran: 'pont', acteur: 'hugo', titre: 'Lundi — la carte Météo',
      legende: 'Sacha tire la carte Météo : Brume, un dîner en chuchotant. Hugo paie 4 Souffle pour une Route libre ; Sacha retire : Calme plat, mardi soir sans écran.',
      replique: '— Trop nul. Route libre.',
      evenements: [JOUR, { type: 'tirer_meteo', carte: 'brume' }, pouvoir('hugo', 'route_libre'),
        { type: 'tirer_meteo', carte: 'calme_plat', jour: '2027-01-05' }] },
    { n: 4, date: '2027-01-04', ecran: 'manoeuvres', acteur: 'hugo', titre: 'Lundi — le quart',
      legende: 'Hugo a vidé le lave-vaisselle et sorti les bacs ; Sacha a mis le couvert, rangé l\u2019entrée, et arrosé les plantes « parce qu\u2019elles avaient soif » : une initiative. Toute manœuvre vaut 5 milles, à toute taille.',
      replique: '— Il a 8 ans, taille S. Tu en as 11, taille L. Chacun porte à sa taille.',
      evenements: [m('hugo', 'M06', 'fond'), m('hugo', 'M09', 'jour'), m('sacha', 'M01', 'fond'), m('sacha', 'M03', 'jour'),
        m('sacha', 'M04', 'initiative'), m('claire', 'M16', 'fond'), m('claire', 'M17', 'jour'),
        m('julien', 'M14', 'fond'), m('julien', 'M18', 'jour')] },
    { n: 5, date: '2027-01-04', ecran: 'livre', sous: 'point_du_soir', acteur: 'sacha', titre: 'Lundi — point du soir',
      legende: 'Point du soir : Le Narval est à 45 milles. Hugo n\u2019était pas prêt à 7 h 45, les chaussures de Julien sont restées dans l\u2019entrée ; Claire écrit un merci à Sacha pour les plantes : premier fanal.',
      replique: '— Papa, t\u2019as pas tenu ton poste.',
      evenements: plat(blocs('sacha', 'matin', 'retour', 'soir'), blocs('hugo', 'retour', 'soir'),
        blocs('claire', 'journee', 'retour', 'soir'), blocs('julien', 'journee', 'soir'),
        [merci('claire', 'sacha', 'Pour les plantes, qui avaient soif.'), clore('sacha')]) },

    { n: 6, date: '2027-01-05', ecran: 'poste', acteur: 'sacha', titre: 'Mardi — le pavillon gris',
      legende: 'Julien est parti. Sacha rentre de la piscine, touche son portrait, puis le pavillon gris : le couvert est orphelin, et Hugo le prend — une initiative.',
      replique: '— Bon. Mais c\u2019est pour le bateau, pas pour lui.',
      evenements: [JOUR, { type: 'hisser_pavillon', par: 'sacha' }, m('hugo', 'M06', 'fond'), m('hugo', 'M10', 'jour'),
        m('hugo', 'M01', 'initiative'), m('claire', 'M16', 'fond'), m('claire', 'M14', 'jour')] },
    { n: 7, date: '2027-01-05', ecran: 'livre', sous: 'point_du_soir', acteur: 'sacha', titre: 'Mardi — liaison radio',
      legende: 'À 19 h 30, liaison radio : Julien demande où en est Le Narval ; calme plat oblige, on sort le Uno. Sacha plafonne à 10 Souffle et dicte un merci.',
      replique: '— À Hugo, pour le couvert.',
      evenements: plat(blocs('julien', 'soir'), blocs('sacha', 'matin', 'retour', 'soir'), blocs('hugo', 'matin', 'retour', 'soir'),
        blocs('claire', 'journee', 'retour', 'soir'), [merci('sacha', 'hugo', 'À Hugo, pour le couvert.'), clore('sacha')]) },

    { n: 8, date: '2027-01-06', ecran: 'livre', acteur: 'sacha', titre: 'Mercredi — à reprendre, bien vu',
      legende: 'Hugo déclare le lavabo nettoyé ; Claire voit le dentifrice séché, ne frotte pas, et touche « à reprendre ». Sacha, Vigie cette semaine, remarque les couverts rangés dans le bon sens : trois Souffle, et le lave-vaisselle d\u2019Hugo vaut 10 milles au lieu de 5.',
      replique: '— Bien vu, Hugo !',
      evenements: [JOUR, m('hugo', 'M12', 'jour'), { type: 'dire_a_reprendre', par: 'claire', ligne: '@M12' },
        m('hugo', 'M12', 'jour'), m('hugo', 'M06', 'fond'), pouvoir('sacha', 'bien_vu', { ligne: '@M06' })] },
    { n: 9, date: '2027-01-06', ecran: 'poste', acteur: 'claire', titre: 'Mercredi — une heure tranquille',
      legende: 'Claire s\u2019offre Une heure tranquille : 6 Souffle, de 10 à 4 ; les garçons se débrouillent seuls de 17 à 18 heures et la regardent lire, médusés. Au point du soir, Le Narval est à 110 milles.',
      replique: null,
      evenements: plat([{ type: 'prendre_permission', par: 'claire', permission: 'heure_tranquille' },
        m('sacha', 'M01', 'fond'), m('sacha', 'M02', 'jour'),
        m('sacha', null, 'initiative', 'J\u2019ai vu que le courrier était par terre, alors je l\u2019ai mis sur le buffet.'),
        m('claire', 'M16', 'fond'), m('claire', 'M14', 'jour')],
        blocs('sacha', 'matin', 'retour', 'soir'), blocs('hugo', 'matin', 'retour', 'soir'),
        blocs('claire', 'journee', 'retour', 'soir'), blocs('julien', 'soir'), [clore('sacha')]) },

    { n: 10, date: '2027-01-07', ecran: 'pont', acteur: 'julien', titre: 'Jeudi — le retour de Julien',
      legende: 'Julien rentre à 19 heures, pizzas sous le bras. Le sablier d\u2019Hugo est fini depuis vingt minutes, ses devoirs ne sont pas faits.',
      replique: '— Ce soir, console tant que vous voulez.',
      evenements: [JOUR, m('sacha', 'M01', 'fond'), m('sacha', 'M03', 'jour'), m('claire', 'M16', 'fond'), m('claire', 'M17', 'jour'),
        m('hugo', 'M06', 'fond'), m('julien', 'M18', 'jour'),
        { type: 'lancer_sablier', par: 'hugo', minutes: 30 }, { type: 'arreter_sablier', par: 'hugo', minutes: 50 }] },
    { n: 11, date: '2027-01-07', ecran: 'pont', acteur: 'claire', titre: 'Jeudi — la brèche',
      legende: 'Hugo dit « trêve » ; cinq minutes plus tard, Claire touche « brèche », puis « la console s\u2019arrête au sablier » : aucun nom n\u2019est demandé, une marque rouge apparaît sur la coque. Julien ne peut cocher qu\u2019un bloc sur trois ; pas de fanal ce jeudi.',
      replique: '— Trêve.',
      evenements: plat([{ type: 'signaler_breche', regle: 'R3' }], blocs('julien', 'retour'), blocs('hugo', 'matin'),
        blocs('sacha', 'matin', 'retour'), blocs('claire', 'retour'), [clore('sacha')]) },

    { n: 12, date: '2027-01-08', ecran: 'poste', acteur: 'julien', titre: 'Vendredi — la ration chaude',
      legende: 'Claire, rentrée d\u2019une journée dure, hisse le pavillon gris. Julien, Coq, lance une Ration chaude : deux Souffle en moins pour lui, deux en plus pour elle ; elle lui écrit un merci.',
      replique: '— Les parents aussi ils ont le droit ? — Un par semaine, comme toi.',
      evenements: [JOUR, { type: 'hisser_pavillon', par: 'claire' }, pouvoir('julien', 'ration_chaude', { cible: 'claire' }),
        merci('claire', 'julien', 'Pour le thé, et pour les pâtes.'),
        m('julien', 'M14', 'fond'), m('julien', 'M18', 'jour'), m('hugo', 'M06', 'fond'), m('hugo', 'M09', 'jour'),
        m('hugo', 'M16', 'initiative'), m('sacha', 'M01', 'fond'), m('sacha', 'M02', 'jour'),
        m('sacha', null, 'initiative', 'J\u2019ai vu que maman était à plat, alors j\u2019ai rangé ses chaussures et sa sacoche.')] },
    { n: 13, date: '2027-01-08', ecran: 'pont', acteur: 'julien', titre: 'Vendredi — la réparation',
      legende: 'Au point du soir, Julien répare : il portera au carré une « veille de retour ». La marque rouge s\u2019efface ; 180 milles, trente de Ouessant.',
      replique: '— La brèche d\u2019hier, c\u2019est moi. J\u2019ai changé de cap tout seul.',
      evenements: plat([{ type: 'reparer_breche', breche: 'B1', reparation: 'R6', signeePar: 'julien', proposition: VEILLE }],
        blocs('julien', 'journee', 'retour', 'soir'), blocs('claire', 'retour', 'soir'),
        blocs('sacha', 'matin', 'retour', 'soir'), blocs('hugo', 'matin', 'retour', 'soir'), [clore('sacha')]) },

    { n: 14, date: '2027-01-09', ecran: 'pont', acteur: 'sacha', titre: 'Samedi — il manque quinze',
      legende: 'Claire travaille. À 10 heures, couvert du petit-déjeuner, lave-vaisselle et courses faits, Le Narval est à 195.',
      replique: '— Il manque quinze !',
      evenements: [JOUR, m('sacha', 'M01', 'fond'), m('hugo', 'M06', 'fond'), m('julien', 'M15', 'jour')] },
    { n: 15, date: '2027-01-09', ecran: 'pont', acteur: 'sacha', titre: 'Samedi — Ouessant',
      legende: 'Sacha lance Tous sur le pont : quatre Souffle, cinq minutes dans le salon, 205. Hugo prend l\u2019aspirateur sans rien dire : 210, Ouessant ; Julien, témoin, lui écrit un merci.',
      replique: '— Tous sur le pont !',
      evenements: [pouvoir('sacha', 'tous_sur_le_pont'), m('hugo', 'M10', 'jour'),
        merci('julien', 'hugo', 'Pour l\u2019aspirateur, pris sans qu\u2019on demande rien.')] },
    { n: 16, date: '2027-01-09', ecran: 'pont', acteur: 'julien', titre: 'Samedi — l\u2019escale',
      legende: 'Le soir, tournoi à quatre. Julien dépense 4 Souffle pour une Table du coq — pique-nique sur le tapis du salon, manettes posées — et Hugo s\u2019achète un Quart d\u2019heure de rab ; la journée finit à 225 milles.',
      replique: null,
      evenements: plat([{ type: 'tenir_escale', point: 'ouessant' }, pouvoir('julien', 'table_du_coq'),
        { type: 'prendre_permission', par: 'hugo', permission: 'quart_d_heure_de_rab' },
        m('julien', 'M14', 'fond'), m('sacha', 'M02', 'jour'), m('claire', 'M16', 'fond')],
        blocs('sacha', 'matin', 'soir'), blocs('hugo', 'matin'), blocs('claire', 'journee', 'soir'),
        blocs('julien', 'journee', 'soir'), [clore('sacha')]) },

    { n: 17, date: '2027-01-10', ecran: 'carre', sous: 'temps:1', acteur: 'hugo', titre: 'Dimanche — le premier carré',
      legende: 'Premier carré : 255 milles, quatre fanaux sur sept. Hugo, Navigateur, reporte la position sur la carte ; on lit les mercis.',
      replique: null,
      evenements: [JOUR, m('sacha', 'M01', 'fond'), m('sacha', 'M03', 'jour'), m('hugo', 'M06', 'fond'), m('hugo', 'M12', 'jour'),
        m('claire', 'M16', 'fond'), m('julien', 'M14', 'fond'),
        { type: 'ouvrir_carre' }, { type: 'reporter_position', par: 'hugo' }] },
    { n: 18, date: '2027-01-10', ecran: 'carre', sous: 'temps:3', acteur: 'claire', titre: 'Dimanche — à voir',
      legende: 'Point « à voir » : la veille de retour, adoptée à quatre voix — Claire lève la main la dernière.',
      replique: null,
      evenements: [{ type: 'trancher_a_voir', aVoir: 'V1', decision: 'adopte' },
        { type: 'modifier_reglement', action: 'amender', regle: 'R3',
          texte: 'Veille de retour : un quart d\u2019heure de plus le soir où Julien rentre, si le poste du retour est tenu.' }] },
    { n: 19, date: '2027-01-10', ecran: 'carre', sous: 'temps:6', acteur: 'sacha', titre: 'Dimanche — la passation',
      legende: 'Chacun garde sa manœuvre de fond ; pour les Scilly, ce sera une soirée crêpes. Puis Sacha passe le sifflet à Hugo, Bosco de la semaine 2.',
      replique: null,
      evenements: plat([{ type: 'choisir_fond', par: 'hugo', manoeuvre: 'M06' }, { type: 'choisir_fond', par: 'sacha', manoeuvre: 'M01' },
        { type: 'choisir_fond', par: 'claire', manoeuvre: 'M16' }, { type: 'choisir_fond', par: 'julien', manoeuvre: 'M14' },
        { type: 'proposer_escales', par: 'hugo', point: 'scilly', propositions: ['E02', 'E03', 'E04'] },
        { type: 'choisir_escale', point: 'scilly', choix: 'E03' }, { type: 'passer_le_sifflet' }],
        blocs('sacha', 'matin', 'soir'), blocs('hugo', 'matin', 'soir'), blocs('claire', 'journee', 'soir'),
        blocs('julien', 'journee', 'soir'), [clore('sacha')]) },
    { n: 20, date: '2027-01-11', ecran: 'pont', acteur: 'hugo', titre: 'Lundi 11 — nouvelle semaine',
      legende: 'Lundi : Hugo est Bosco et tient la Vigie à son tour ; les pavillons gris sont rendus, les fanaux éteints, le compteur de la semaine repart de zéro. Rien n\u2019est retiré de ce qui est acquis.',
      replique: null,
      evenements: [JOUR, { type: 'tirer_meteo', carte: 'vent_arriere', jour: '2027-01-13' }] },

    { n: 21, date: '2027-01-24', ecran: 'carre', sous: 'temps:1', acteur: 'claire', charge: 'M1_CRISE', titre: 'Mois 1 — la crise',
      legende: 'Semaine 3 : la nouveauté retombe, Julien est parti trois nuits, 140 milles seulement. Le bateau est à 620, à dix milles de Cork : pas d\u2019escale, et la porte d\u2019Hugo claque ; Claire, Bosco, s\u2019en tient à ce qui est écrit : le Livre ne fait de total pour personne.',
      replique: '— C\u2019est la faute d\u2019Hugo ! Mercredi il a rien fait ! — Ton jeu de bébé, j\u2019en ai rien à faire.',
      evenements: [{ type: 'ouvrir_carre' }, { type: 'reporter_position', par: 'hugo' }] },
    { n: 22, date: '2027-01-24', ecran: 'poste', acteur: 'hugo', titre: 'Mois 1 — le tête-à-tête',
      legende: 'Le soir, Julien frappe à la cabine d\u2019Hugo et lui propose son tête-à-tête. Deux décisions suivent, dans les règles : Hugo reçoit enfin son brevet d\u2019officier et dessinera la traversée 2 ; le samedi, c\u2019est lui qui cuisinera.',
      replique: 'Hugo, sur les cases à cocher : « c\u2019est pour les petits ».',
      evenements: [{ type: 'tete_a_tete', par: 'julien', avec: 'hugo' }, { type: 'remettre_brevet', par: 'julien', a: 'hugo' },
        { type: 'choisir_fond', par: 'hugo', manoeuvre: 'M13', jour: 5 }] },
    { n: 23, date: '2027-01-31', ecran: 'carte', acteur: null, charge: 'M1_CORK', titre: 'Mois 1 — Cork',
      legende: 'Semaine 4 : 190 milles, cumul 810, escale de Cork. Au 31 janvier : trois escales, un week-end en mer, aucune brèche ouverte.',
      replique: null,
      evenements: [{ type: 'ouvrir_carre' }, { type: 'reporter_position', par: 'hugo' }] },
    { n: 24, date: '2027-02-14', ecran: 'pont', acteur: 'sacha', charge: 'T1_FIN', titre: 'Mois 1 — Reykjavik',
      legende: 'Le dernier dimanche avant les vacances, à 17 heures, Le Narval est à 1 245. Sacha lance un Tous sur le pont, Hugo prend une manœuvre orpheline : 1 260, Reykjavik.',
      replique: null,
      evenements: [pouvoir('sacha', 'tous_sur_le_pont'), m('hugo', 'M16', 'initiative')] },

    { n: 25, date: '2027-03-07', ecran: 'carte', acteur: 'sacha', charge: 'M3_EMBARQUEMENT', titre: 'Mois 3 — la traversée 2',
      legende: 'Traversée 2, dessinée par Hugo : Reykjavik – Horta, aux Açores, « pour les cachalots ». L\u2019ordre s\u2019inverse : Julien prend Barreur, Claire Gabier, et tous deux laissent à Sacha Navigateur, enfin ; Hugo prend Coq, et les postes passent à la semaine.',
      replique: null, evenements: [] },
    { n: 26, date: '2027-03-14', ecran: 'carre', sous: 'temps:0', acteur: 'hugo', charge: 'M3_MOUILLAGE', titre: 'Mois 3 — le mouillage',
      legende: 'Semaine 10 : Julien s\u2019absente trois nuits, Claire travaille de nuit, trois jours sans point du soir — mouillage automatique. Au carré, Hugo, Bosco, lit la seule question : lever l\u2019ancre, alléger, ou rester au port ?',
      replique: '— Alléger. Je n\u2019en peux plus de cocher.',
      evenements: [{ type: 'ouvrir_carre' }, { type: 'repondre_mouillage', reponse: 'alleger' }] },
    { n: 27, date: '2027-04-07', ecran: 'poste', acteur: 'sacha', charge: 'M3_AVRIL', titre: 'Mois 3 — l\u2019échange de quarts',
      legende: 'Un soir d\u2019avril, Sacha, sans qu\u2019on lui demande rien, lance un Échange de quarts pour qu\u2019Hugo n\u2019ait pas les poubelles le soir de son match. La journée se juge d\u2019une touche : belle, à trois présents.',
      replique: null,
      evenements: [pouvoir('sacha', 'echange_de_quarts', { marins: ['sacha', 'hugo'], manoeuvres: ['M01', 'M09'] }),
        { type: 'juger_journee', verdict: 'belle' }, clore('hugo')] },
    { n: 28, date: '2027-04-08', ecran: 'livre', acteur: 'hugo', titre: 'Mois 3 — le merci d\u2019Hugo',
      legende: 'Le lendemain, une ligne au Livre. Le premier merci d\u2019Hugo à son frère.',
      replique: '« Merci Sacha. H. »',
      evenements: [JOUR, merci('hugo', 'sacha', 'Merci Sacha. H.')] },

    { n: 29, date: '2027-06-27', ecran: 'carre', sous: 'temps:3', acteur: 'claire', charge: 'M6', titre: 'Mois 6 — la règle du téléphone',
      legende: 'Troisième traversée bouclée. Tiennent : le couvert, les chaussures de Julien, le carré trois dimanches sur quatre, le dîner du samedi d\u2019Hugo ; pas le matin de Sacha sans Julien, ni Claire, qui refait encore derrière. Au dernier carré avant l\u2019été, on vote la règle du futur téléphone d\u2019Hugo, avant qu\u2019il n\u2019arrive : il dormira dans la cale.',
      replique: null,
      evenements: [{ type: 'ouvrir_carre' }, { type: 'modifier_reglement', action: 'ajouter',
        regle: { id: 'R7', texte: 'La nuit, les téléphones dorment dans la cale', qui: 'tous', reparation: 'téléphone dans la cale dès le dîner, le lendemain' } }] },
    { n: 30, date: '2027-06-27', ecran: 'pont', acteur: null, titre: 'Mois 6 — grand carénage',
      legende: 'Puis grand carénage : aucun jeu jusqu\u2019en septembre.',
      replique: null,
      evenements: [{ type: 'passer_le_sifflet' }, { type: 'ouvrir_carenage' }] },

    { n: 31, date: '2027-10-10', ecran: 'carre', sous: 'temps:1', acteur: 'julien', charge: 'M12_T4', titre: 'Mois 12 — la tablette du dimanche',
      legende: 'Traversée 4 : la tablette ne sort plus que le dimanche, les pouvoirs sont trois cartons par semaine, et l\u2019étape se juge au carré. Hugo, en 6e, joue mollement.',
      replique: null,
      evenements: [{ type: 'ouvrir_carre' }, { type: 'juger_etape', tenue: true },
        merci('claire', 'sacha', 'Pour la musique du trajet de jeudi.', '2027-10-07')] },
    { n: 32, date: '2027-11-28', ecran: 'pont', acteur: 'sacha', charge: 'M12_T5', titre: 'Mois 12 — sans instruments',
      legende: 'Traversée 5, navigation sans instruments : plus de milles, plus de Souffle ; restent les rôles, les mercis, le carré. Hugo ne prend plus de rôle ; il vient au carré, cuisine le samedi, et dit toujours « trêve ».',
      replique: null,
      evenements: [merci('sacha', 'hugo', 'Pour le gratin de samedi.', '2027-11-27')] },
    { n: 33, date: '2027-12-19', ecran: 'carre', sous: 'temps:6', acteur: 'hugo', charge: 'M12_FIN', titre: 'Mois 12 — le désarmement',
      legende: 'Désarmement. On garde le carré deux dimanches par mois, le coup de sifflet unique, le pavillon gris, la trêve, la cale, une escale par mois ; on abandonne les milles, le Souffle, les cartes, la tablette.',
      replique: null,
      evenements: [{ type: 'ouvrir_carre' }, { type: 'desarmer',
        garde: ['le carré, deux dimanches par mois', 'le coup de sifflet unique', 'le pavillon gris', 'la trêve', 'la cale', 'une escale par mois'],
        abandonne: ['les milles', 'le Souffle', 'les cartes', 'la tablette'] }] },
    { n: 34, date: '2027-12-19', ecran: 'livre', acteur: 'sacha', titre: 'Mois 12 — sous le sapin',
      legende: 'Le Livre de bord, imprimé, est sous le sapin.',
      replique: '— Et on repartira un jour ? — Quand tu veux. C\u2019est toi qui traces la route.',
      evenements: [{ type: 'imprimer_livre' }] }
  ];

  var allerA = [
    { libelle: 'J0', pas: 1 }, { libelle: 'Lundi', pas: 3 }, { libelle: 'Mardi', pas: 6 }, { libelle: 'Mercredi', pas: 8 },
    { libelle: 'Jeudi', pas: 10 }, { libelle: 'Vendredi', pas: 12 }, { libelle: 'Samedi', pas: 14 }, { libelle: 'Dimanche', pas: 17 },
    { libelle: 'Mois 1', pas: 21 }, { libelle: 'Mois 3', pas: 25 }, { libelle: 'Mois 6', pas: 29 }, { libelle: 'Mois 12', pas: 31 }
  ];

  /* ------------------------------------------------------------------ 8. États de saut : dix correctifs
     Un état de saut = l'état de fin du pas 20, puis les correctifs successifs
     jusqu'à celui demandé, par fusion profonde (un tableau remplace le précédent).
     Trois clés sont traitées à part par le moteur :
       « embarque »  → un embarquement (R27) appliqué avant la fusion ;
       « membres »   → objet indexé par identifiant de marin, fusionné marin par marin ;
       « journal »   → les lignes détaillées ; la ligne « solde » est calculée
                        pour que cumul = somme des milles.
     Tout ce qui n'est pas dans le récit de l'option est une valeur (dossier). */
  function fanaux(s) { return s.split('').map(function (c) { return c === '1'; }); }
  function pointH(semaine, date, milles, cumul, nFanaux, bosco, carte, traversee) {
    return { semaine: semaine, date: date, milles: milles, cumul: cumul, fanaux: nFanaux, bosco: bosco, meteo: carte, traversee: traversee };
  }
  function ligneM(date, par, manoeuvre, genre, plus) {
    var l = { date: date, type: 'manoeuvre', par: par, manoeuvre: manoeuvre, genre: genre, milles: 5, statut: 'faite', marques: [] };
    for (var k in (plus || {})) { l[k] = plus[k]; }
    return l;
  }
  function ligneMerci(date, de, a, texte) {
    return { date: date, type: 'merci', par: de, a: a, texte: texte, milles: 0, statut: 'faite', marques: [] };
  }
  function ligne(date, type, plus) {
    var l = { date: date, type: type, milles: 0, statut: 'faite', marques: [] };
    for (var k in (plus || {})) { l[k] = plus[k]; }
    return l;
  }
  var R3_AMENDEE = [regles.R1, regles.R2,
    { id: 'R3', texte: regles.R3.texte, qui: regles.R3.qui, reparation: regles.R3.reparation, origine: 'defaut',
      amendements: [{ date: '2027-01-10', texte: 'Veille de retour : un quart d\u2019heure de plus le soir où Julien rentre, si le poste du retour est tenu.' }] },
    regles.R4, regles.R5, regles.R6];

  var H1 = [
    pointH(1, '2027-01-10', 255, 255, 4, 'sacha', 'calme_plat', 1),
    pointH(2, '2027-01-17', 225, 480, 5, 'hugo', 'vent_arriere', 1),
    pointH(3, '2027-01-24', 140, 620, 2, 'claire', 'courrier_du_bord', 1),
    pointH(4, '2027-01-31', 190, 810, 4, 'julien', 'homme_a_la_mer', 1),
    pointH(5, '2027-02-07', 215, 1025, 5, 'sacha', 'dauphins', 1),
    pointH(6, '2027-02-14', 235, 1260, 5, 'hugo', 'silence_radio', 1)
  ];
  var H2 = [
    pointH(10, '2027-03-14', 40, 1300, 1, 'hugo', 'banc_de_cachalots', 2),
    pointH(11, '2027-03-21', 200, 1500, 3, 'claire', 'quart_de_nuit', 2),
    pointH(12, '2027-03-28', 220, 1720, 4, 'julien', 'vent_arriere', 2),
    pointH(13, '2027-04-04', 190, 1910, 3, 'sacha', 'dauphins', 2),
    pointH(14, '2027-04-11', 210, 2120, 3, 'hugo', 'vent_debout', 2),
    pointH(15, '2027-04-18', 200, 2320, 2, 'claire', 'calme_plat', 2),
    pointH(18, '2027-05-09', 200, 2520, 4, 'hugo', 'escale_technique', 2)
  ];
  var H3 = [
    pointH(19, '2027-05-16', 205, 2725, 3, 'claire', 'silence_radio', 3),
    pointH(20, '2027-05-23', 215, 2940, 4, 'julien', 'vent_arriere', 3),
    pointH(21, '2027-05-30', 190, 3130, 2, 'sacha', 'quart_inverse', 3),
    pointH(22, '2027-06-06', 220, 3350, 4, 'hugo', 'dauphins', 3),
    pointH(23, '2027-06-13', 210, 3560, 3, 'claire', 'calme_plat', 3),
    pointH(24, '2027-06-20', 220, 3780, 5, 'julien', 'homme_a_la_mer', 3)
  ];
  var H4 = [
    pointH(36, '2027-09-12', 210, 3990, 3, 'julien', 'brume', 4),
    pointH(37, '2027-09-19', 210, 4200, 2, 'sacha', 'vent_debout', 4),
    pointH(38, '2027-09-26', 210, 4410, 4, 'hugo', 'calme_plat', 4),
    pointH(39, '2027-10-03', 210, 4620, 2, 'claire', 'silence_radio', 4)
  ];
  function galons(role1, role2, role3, role4) {
    var g = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) { g.push({ role: arguments[i], traversee: i + 1 }); } }
    return g;
  }
  function escale(point, choix, atteinteLe, prevueLe, tenueLe, propositions) {
    return { point: point, propositions: propositions || [], choix: choix || null, atteinteLe: atteinteLe || null, prevueLe: prevueLe || null, tenueLe: tenueLe || null };
  }
  function semaine(numero, lundi, bosco, milles, fx, plus) {
    var s = { numero: numero, lundi: lundi, bosco: bosco, roleVacant: 'vigie', milles: milles, fanaux: fanaux(fx),
      pavillons: {}, meteo: { carte: null, jour: null, ecartee: null, routeLibre: false, declenchee: false, texteLibre: null },
      pointsDuSoir: fanaux('0000000'), carreTenu: false, carre: null, aNavigue: milles > 0 };
    for (var k in (plus || {})) { s[k] = plus[k]; }
    return s;
  }
  function carteMeteo(carte, jour, declenchee) {
    return { carte: carte, jour: jour || null, ecartee: null, routeLibre: false, declenchee: !!declenchee, texteLibre: null };
  }
  var JOUR_NEUF = {};   /* le moteur complète avec un jour neuf */

  var correctifs = [
    /* ---------------------------------------------------------------- 8.1 Traversée 1 */
    { nom: 'M1_CRISE', etat: {
      date: '2027-01-24',
      semaine: semaine(3, '2027-01-18', 'claire', 140, '1000100', { meteo: carteMeteo('courrier_du_bord'), pointsDuSoir: fanaux('1111110') }),
      navire: { cumul: 620, position: 620, aLaCape: false, mouillage: null, joursSansPoint: 0 },
      membres: { sacha: { souffle: 6 }, hugo: { souffle: 8 }, claire: { souffle: 7 }, julien: { souffle: 4 } },
      presence: { exceptions: [{ qui: 'julien', du: '2027-01-19', au: '2027-01-21' }] },
      escales: [
        escale('ouessant', 'E01', '2027-01-09', '2027-01-09', '2027-01-09', ['E02', 'E03', 'E01']),
        escale('scilly', 'E03', '2027-01-14', '2027-01-16', '2027-01-16', ['E02', 'E03', 'E04']),
        escale('cork', 'E05', null, null, null, ['E05', 'E08', 'E09']),
        escale('hebrides'), escale('feroe'), escale('reykjavik', 'E10')],
      historique: H1.slice(0, 2),
      paquet: { pioche: ['homme_a_la_mer', 'dauphins', 'silence_radio', 'petole', 'quart_inverse', 'avarie_de_cambuse', 'visite_au_port', 'carte_blanche', 'brume'],
        jouees: ['calme_plat', 'vent_arriere', 'courrier_du_bord'] },
      reglement: R3_AMENDEE,
      breches: [{ id: 'B1', regle: 'R3', ouverteLe: '2027-01-07', refermeeLe: '2027-01-08', reparation: 'R6', signeePar: 'julien' }],
      aVoir: [{ id: 'V1', texte: VEILLE, ligne: null, ouvertLe: '2027-01-08', decision: 'adopte' }],
      jour: JOUR_NEUF,
      journal: [
        ligne('2027-01-18', 'meteo', { carte: 'courrier_du_bord', action: 'tiree' }),
        ligneMerci('2027-01-18', 'claire', 'hugo', 'Pour les bacs sortis sous la pluie.'),
        { date: '2027-01-19', type: 'manoeuvre', par: 'sacha', manoeuvre: 'M02', genre: 'main_forte', pouvoir: 'main_forte', role: 'gabier',
          cible: 'hugo', couvre: { qui: 'hugo', manoeuvre: 'M06', genre: 'fond' },
          milles: 5, souffle: { sacha: -3 }, statut: 'faite', marques: ['main_forte_pour:hugo'] },
        ligne('2027-01-20', 'pas_faite', { manoeuvre: 'M06' }),
        ligneMerci('2027-01-22', 'julien', 'sacha', 'Pour m\u2019avoir attendu avant de lancer le film.'),
        ligneM('2027-01-24', 'sacha', 'M01', 'fond'), ligneM('2027-01-24', 'claire', 'M16', 'fond'),
        ligneM('2027-01-24', 'julien', 'M14', 'fond')
      ] } },
    { nom: 'M1_CORK', etat: {
      date: '2027-01-31',
      semaine: semaine(4, '2027-01-25', 'julien', 190, '1101010', { meteo: carteMeteo('homme_a_la_mer', null, true), pointsDuSoir: fanaux('1111110') }),
      navire: { cumul: 810, position: 810 },
      membres: { sacha: { souffle: 9 }, hugo: { souffle: 7, brevetOfficier: true, fondExceptions: { 5: 'M13' } },
        claire: { souffle: 10 }, julien: { souffle: 6, teteATeteUtilise: true } },
      escales: [
        escale('ouessant', 'E01', '2027-01-09', '2027-01-09', '2027-01-09', ['E02', 'E03', 'E01']),
        escale('scilly', 'E03', '2027-01-14', '2027-01-16', '2027-01-16', ['E02', 'E03', 'E04']),
        escale('cork', 'E05', '2027-01-25', '2027-01-30', '2027-01-30', ['E05', 'E08', 'E09']),
        escale('hebrides', 'E02', null, null, null, ['E02', 'E07', 'E04']), escale('feroe'), escale('reykjavik', 'E10')],
      historique: H1.slice(0, 3),
      paquet: { pioche: ['dauphins', 'silence_radio', 'petole', 'quart_inverse', 'avarie_de_cambuse', 'visite_au_port', 'carte_blanche', 'brume'],
        jouees: ['calme_plat', 'vent_arriere', 'courrier_du_bord', 'homme_a_la_mer'] },
      journal: [
        ligne('2027-01-25', 'meteo', { carte: 'homme_a_la_mer', action: 'tiree' }),
        ligne('2027-01-25', 'escale', { point: 'cork', action: 'en_vue', prevueLe: '2027-01-30' }),
        ligneMerci('2027-01-25', 'hugo', 'julien', 'Pour le brevet. Et pour avoir frappé.'),
        ligneMerci('2027-01-26', 'sacha', 'claire', 'Pour l\u2019histoire lue jusqu\u2019au bout.'),
        ligne('2027-01-27', 'meteo', { carte: 'homme_a_la_mer', action: 'signal', milles: 10 }),
        ligneMerci('2027-01-28', 'claire', 'sacha', 'Pour avoir été prêt à 7 h 40, sans coup de sifflet.'),
        ligneM('2027-01-30', 'hugo', 'M13', 'fond'),
        ligne('2027-01-30', 'escale', { point: 'cork', action: 'tenue' }),
        ligneMerci('2027-01-30', 'julien', 'hugo', 'Pour le dîner du samedi : des pâtes, et bonnes.'),
        ligneM('2027-01-31', 'sacha', 'M01', 'fond'), ligneM('2027-01-31', 'hugo', 'M06', 'fond'),
        ligneM('2027-01-31', 'claire', 'M16', 'fond'), ligneM('2027-01-31', 'julien', 'M14', 'fond')
      ] } },
    { nom: 'T1_FIN', etat: {
      date: '2027-02-14',
      semaine: semaine(6, '2027-02-08', 'hugo', 220, '1101110', { meteo: carteMeteo('silence_radio', '2027-02-11'),
        pavillons: { claire: '2027-02-14' }, pointsDuSoir: fanaux('1111110') }),
      navire: { cumul: 1245, position: 1245 },
      membres: { sacha: { souffle: 9 }, hugo: { souffle: 6 }, claire: { souffle: 5 }, julien: { souffle: 8 } },
      escales: [
        escale('ouessant', 'E01', '2027-01-09', '2027-01-09', '2027-01-09', ['E02', 'E03', 'E01']),
        escale('scilly', 'E03', '2027-01-14', '2027-01-16', '2027-01-16', ['E02', 'E03', 'E04']),
        escale('cork', 'E05', '2027-01-25', '2027-01-30', '2027-01-30', ['E05', 'E08', 'E09']),
        escale('hebrides', 'E02', '2027-02-01', '2027-02-06', '2027-02-06', ['E02', 'E07', 'E04']),
        escale('feroe', 'E06', '2027-02-08', '2027-02-13', '2027-02-13', ['E06', 'E08', 'E09']),
        escale('reykjavik', 'E10')],
      historique: H1.slice(0, 5),
      paquet: { pioche: ['petole', 'quart_inverse', 'avarie_de_cambuse', 'visite_au_port', 'carte_blanche', 'brume'],
        jouees: ['calme_plat', 'vent_arriere', 'courrier_du_bord', 'homme_a_la_mer', 'dauphins', 'silence_radio'] },
      jour: { orphelines: ['M16'] },
      journal: [
        ligne('2027-02-08', 'escale', { point: 'feroe', action: 'en_vue', prevueLe: '2027-02-13' }),
        ligneMerci('2027-02-08', 'hugo', 'sacha', 'Pour m\u2019avoir laissé la dernière crêpe.'),
        ligneMerci('2027-02-09', 'claire', 'julien', 'Pour la liaison radio, à l\u2019heure.'),
        ligneMerci('2027-02-11', 'julien', 'claire', 'Pour le silence radio tenu, même quand le sac traînait.'),
        ligneMerci('2027-02-12', 'sacha', 'hugo', 'Pour m\u2019avoir expliqué la carte.'),
        ligne('2027-02-13', 'escale', { point: 'feroe', action: 'tenue' }),
        ligneMerci('2027-02-13', 'sacha', 'julien', 'Pour la cabane du bivouac.'),
        ligne('2027-02-14', 'pavillon', { par: 'claire' }),
        ligneM('2027-02-14', 'sacha', 'M01', 'fond'), ligneM('2027-02-14', 'sacha', 'M03', 'jour'),
        ligneM('2027-02-14', 'hugo', 'M06', 'fond'), ligneM('2027-02-14', 'hugo', 'M09', 'jour'),
        ligneM('2027-02-14', 'julien', 'M17', 'jour')
      ] } },

    /* ---------------------------------------------------------------- 8.2 Traversée 2 */
    { nom: 'M3_EMBARQUEMENT', embarque: { traversee: 2, debut: '2027-03-08',
        roles: { sacha: 'navigateur', hugo: 'coq', claire: 'gabier', julien: 'barreur' }, defi: 'D03',
        galonsAvant: true, pioche: paquetTraversee2 },
      etat: {
      date: '2027-03-07', mode: 'relache', effacement: 2,
      traversee: { departCumul: 1260 },
      semaine: semaine(9, '2027-03-01', 'sacha', 0, '0000000'),
      navire: { cumul: 1260, position: 1260 },
      membres: { sacha: { souffle: 7, fond: 'M01' }, hugo: { souffle: 6, fond: 'M09', fondExceptions: { 5: 'M13' } },
        claire: { souffle: 7, fond: 'M16' }, julien: { souffle: 9, fond: 'M14' } },
      presence: { exceptions: [], relaches: [relachesDeLAnnee[0], relachesDeLAnnee[1]] },
      escales: [escale('vestmann', 'E04', null, null, null, ['E04', 'E02', 'E09']), escale('rockall'), escale('porcupine'),
        escale('point_cachalot'), escale('flores'), escale('horta', 'E10')],
      historique: H1,
      defisPasses: [{ id: 'D01', traversee: 1, tenu: true }],
      jour: JOUR_NEUF,
      journal: [
        ligne('2027-02-14', 'escale', { point: 'reykjavik', action: 'arrivee', traversee: 1 }),
        ligne('2027-02-20', 'escale', { point: 'reykjavik', action: 'tenue', choix: 'E10', traversee: 1 }),
        ligne('2027-03-07', 'embarquement', { traversee: 2 })
      ] } },
    { nom: 'M3_MOUILLAGE', etat: {
      date: '2027-03-14', mode: 'mouillage',
      semaine: semaine(10, '2027-03-08', 'hugo', 40, '1000000', { meteo: carteMeteo('banc_de_cachalots', '2027-03-12'), pointsDuSoir: fanaux('1000000') }),
      navire: { cumul: 1300, position: 1300, mouillage: { depuis: '2027-03-09', motif: 'automatique' }, joursSansPoint: 3 },
      presence: { exceptions: [{ qui: 'julien', du: '2027-03-09', au: '2027-03-11' }] },
      paquet: { pioche: paquetTraversee2.slice(1), jouees: ['banc_de_cachalots'] },
      journal: [
        ligne('2027-03-07', 'embarquement', { traversee: 2 }),
        ligne('2027-03-08', 'meteo', { carte: 'banc_de_cachalots', action: 'tiree' }),
        ligneM('2027-03-08', 'sacha', 'M01', 'fond'), ligneM('2027-03-08', 'sacha', 'M03', 'jour'),
        ligneM('2027-03-08', 'hugo', 'M09', 'fond'), ligneM('2027-03-08', 'hugo', 'M12', 'jour'),
        ligneM('2027-03-08', 'claire', 'M16', 'fond'), ligneM('2027-03-08', 'claire', 'M17', 'jour'),
        ligneM('2027-03-08', 'julien', 'M14', 'fond'), ligneM('2027-03-08', 'julien', 'M18', 'jour'),
        ligneMerci('2027-03-08', 'julien', 'claire', 'Pour avoir tenu la maison avant ta nuit de garde.'),
        ligne('2027-03-12', 'mouillage', { action: 'automatique', depuis: '2027-03-09' })
      ] } },
    { nom: 'M3_AVRIL', etat: {
      date: '2027-04-07', mode: 'navigation', effacement: 3,
      semaine: semaine(14, '2027-04-05', 'hugo', 70, '0100000', { meteo: carteMeteo('vent_debout', '2027-04-09'), pointsDuSoir: fanaux('1100000') }),
      navire: { cumul: 1980, position: 1980, mouillage: null, joursSansPoint: 0 },
      membres: { sacha: { souffle: 8 }, hugo: { souffle: 6 }, claire: { souffle: 9 }, julien: { souffle: 4 } },
      escales: [
        escale('vestmann', 'E04', '2027-03-17', '2027-03-20', '2027-03-20', ['E04', 'E02', 'E09']),
        escale('rockall', 'E07', '2027-03-24', '2027-03-27', '2027-03-27', ['E07', 'E03', 'E08']),
        escale('porcupine', 'E09', '2027-04-01', '2027-04-03', '2027-04-03', ['E09', 'E05', 'E02']),
        escale('point_cachalot', 'E02', null, null, null, ['E02', 'E06', 'E04']), escale('flores'), escale('horta', 'E10')],
      historique: H1.concat(H2.slice(0, 4)),
      paquet: { pioche: paquetTraversee2.slice(5), jouees: paquetTraversee2.slice(0, 5) },
      journal: [
        ligne('2027-03-14', 'effacement', { etape: 3 }),
        ligne('2027-04-03', 'escale', { point: 'porcupine', action: 'tenue' }),
        ligne('2027-04-05', 'meteo', { carte: 'vent_debout', action: 'tiree' }),
        ligne('2027-04-05', 'verdict', { verdict: 'belle', milles: 40 }),
        ligne('2027-04-06', 'verdict', { verdict: 'belle', milles: 30 }),
        ligneMerci('2027-04-06', 'claire', 'hugo', 'Pour avoir lancé la machine sans qu\u2019on en parle.')
      ] } },

    /* ---------------------------------------------------------------- 8.3 Traversées 3 à 5 */
    { nom: 'M6', embarque: { traversee: 3, debut: '2027-05-10',
        roles: { sacha: 'coq', hugo: 'barreur', claire: 'navigateur', julien: 'gabier' }, defi: 'D04',
        galonsAvant: true, pioche: paquetTraversee2.slice(0) },
      etat: {
      date: '2027-06-27', mode: 'relache', effacement: 3,
      traversee: { departCumul: 2520, arriveeLe: '2027-06-20', defi: { id: 'D04', tenu: true } },
      semaine: semaine(25, '2027-06-21', 'sacha', 0, '0010010'),
      navire: { cumul: 3780, position: 3780, mouillage: null, joursSansPoint: 0 },
      membres: {
        sacha: { souffle: 10, galons: galons('gabier', 'navigateur', 'coq') },
        hugo: { souffle: 4, galons: galons('navigateur', 'coq', 'barreur'), capPersonnel: { id: 'C03', tenu: true } },
        claire: { souffle: 8, galons: galons('barreur', 'gabier', 'navigateur') },
        julien: { souffle: 6, galons: galons('coq', 'barreur', 'gabier') } },
      presence: { exceptions: [], relaches: relachesDeLAnnee.slice(0, 3) },
      escales: [
        escale('ponta_delgada', 'E03', '2027-05-16', '2027-05-16', '2027-05-16'), escale('funchal', 'E07', '2027-05-22', '2027-05-22', '2027-05-22'),
        escale('las_palmas', 'E08', '2027-05-29', '2027-05-29', '2027-05-30'), escale('dakhla', 'E04', '2027-06-04', '2027-06-05', '2027-06-05'),
        escale('cap_blanc', 'E05', '2027-06-11', '2027-06-12', '2027-06-12'), escale('dakar', 'E10', '2027-06-20', '2027-06-26', '2027-06-26')],
      historique: H1.concat(H2, H3),
      defisPasses: [{ id: 'D01', traversee: 1, tenu: true }, { id: 'D03', traversee: 2, tenu: true }],
      paquet: { pioche: ['petole', 'carte_blanche', 'banc_de_cachalots', 'quart_de_nuit', 'vent_debout', 'escale_technique'],
        jouees: ['silence_radio', 'vent_arriere', 'quart_inverse', 'dauphins', 'calme_plat', 'homme_a_la_mer'] },
      jour: JOUR_NEUF,
      journal: [
        ligne('2027-06-20', 'escale', { point: 'dakar', action: 'arrivee', traversee: 3 }),
        ligneMerci('2027-06-23', 'sacha', 'hugo', 'Pour le dîner de samedi, encore.'),
        ligne('2027-06-26', 'escale', { point: 'dakar', action: 'tenue', choix: 'E10', traversee: 3 }),
        ligneMerci('2027-06-26', 'claire', 'julien', 'Pour la journée à la mer, téléphone dans la cale.')
      ] } },
    { nom: 'M12_T4', embarque: { traversee: 4, debut: '2027-09-06',
        roles: { sacha: 'barreur', hugo: 'gabier', claire: 'coq', julien: 'navigateur' }, defi: 'D05',
        galonsAvant: false, pioche: paquetDefaut.slice(0) },
      etat: {
      date: '2027-10-10', mode: 'navigation', effacement: 4,
      traversee: { departCumul: 3780 },
      semaine: semaine(40, '2027-10-04', 'julien', 0, '0000000'),
      navire: { cumul: 4620, position: 4620, mouillage: null, joursSansPoint: 0 },
      membres: { sacha: { souffle: 10, cartesPouvoir: 1 }, hugo: { souffle: 10, cartesPouvoir: 3 },
        claire: { souffle: 6, cartesPouvoir: 2 }, julien: { souffle: 8, cartesPouvoir: 0 } },
      presence: { exceptions: [], relaches: relachesDeLAnnee },
      reglement: R3_AMENDEE.concat([{ id: 'R7', texte: regles.R7.texte, qui: 'tous', reparation: regles.R7.reparation, origine: 'carre',
        amendements: [], ajouteeLe: '2027-06-27' }]),
      escales: [
        escale('mindelo', 'E03', '2027-09-12', '2027-09-18', '2027-09-18'), escale('fernando', 'E08', '2027-09-19', '2027-09-25', '2027-09-25'),
        escale('salvador', 'E05', '2027-09-26', '2027-10-02', '2027-10-02'), escale('rio', 'E02', '2027-10-03', '2027-10-09', '2027-10-09'),
        escale('mar_del_plata', 'E09', null, null, null), escale('cap_horn', 'E10')],
      historique: H1.concat(H2, H3, H4),
      defisPasses: [{ id: 'D01', traversee: 1, tenu: true }, { id: 'D03', traversee: 2, tenu: true }, { id: 'D04', traversee: 3, tenu: true }],
      paquet: { pioche: ['vent_arriere', 'courrier_du_bord', 'homme_a_la_mer', 'dauphins', 'petole', 'quart_inverse', 'avarie_de_cambuse', 'visite_au_port'],
        jouees: ['brume', 'vent_debout', 'calme_plat', 'silence_radio'] },
      jour: JOUR_NEUF,
      journal: [
        ligne('2027-09-05', 'embarquement', { traversee: 4 }),
        ligne('2027-10-03', 'etape', { milles: 210, tenue: true }),
        ligne('2027-10-09', 'escale', { point: 'rio', action: 'tenue' })
      ] } },
    { nom: 'M12_T5', embarque: { traversee: 5, debut: '2027-11-08',
        roles: { sacha: 'navigateur', hugo: null, claire: 'gabier', julien: 'coq' }, defi: null,
        galonsAvant: true, pioche: ['calme_plat', 'brume', 'quart_inverse', 'avarie_de_cambuse', 'dauphins', 'courrier_du_bord', 'visite_au_port', 'silence_radio', 'carte_blanche'] },
      etat: {
      date: '2027-11-28', mode: 'navigation', effacement: 5,
      traversee: { departCumul: 5040 },
      semaine: semaine(47, '2027-11-22', 'claire', 0, '0000000', { roleVacant: 'barreur', meteo: carteMeteo('quart_inverse', '2027-11-24') }),
      navire: { cumul: 5040, position: 5040, mouillage: null, joursSansPoint: 0 },
      membres: { hugo: { statut: 'equipier_libre', cartesPouvoir: 0 }, sacha: { cartesPouvoir: 0 }, claire: { cartesPouvoir: 0 }, julien: { cartesPouvoir: 0 } },
      escales: [escale('malouines', 'E04', null, null, '2027-11-13'), escale('tristan'), escale('sainte_helene'),
        escale('praia', 'E02', null, null, null), escale('horta'), escale('saint_malo', 'E10')],
      historique: H1.concat(H2, H3, H4, [pointH(40, '2027-10-10', 210, 4830, 1, 'julien', 'vent_arriere', 4), pointH(41, '2027-10-17', 210, 5040, 3, 'sacha', 'courrier_du_bord', 4)]),
      defisPasses: [{ id: 'D01', traversee: 1, tenu: true }, { id: 'D03', traversee: 2, tenu: true }, { id: 'D04', traversee: 3, tenu: true }, { id: 'D05', traversee: 4, tenu: true }],
      paquet: { pioche: ['avarie_de_cambuse', 'dauphins', 'courrier_du_bord', 'visite_au_port', 'silence_radio', 'carte_blanche'],
        jouees: ['calme_plat', 'brume', 'quart_inverse'] },
      jour: JOUR_NEUF,
      journal: [
        ligne('2027-11-07', 'embarquement', { traversee: 5 }),
        ligne('2027-11-13', 'escale', { point: 'malouines', action: 'tenue' }),
        ligneMerci('2027-11-21', 'julien', 'hugo', 'Pour être venu au carré, et pour le « trêve » de jeudi.'),
        ligne('2027-11-22', 'meteo', { carte: 'quart_inverse', action: 'tiree' })
      ] } },
    { nom: 'M12_FIN', etat: {
      date: '2027-12-19',
      semaine: semaine(50, '2027-12-13', 'hugo', 0, '0100100', { roleVacant: null, meteo: carteMeteo('silence_radio', '2027-12-16') }),
      escales: [escale('malouines', 'E04', null, null, '2027-11-13'), escale('tristan'), escale('sainte_helene'),
        escale('praia', 'E02', null, null, '2027-12-04'), escale('horta'), escale('saint_malo', 'E10')],
      paquet: { pioche: ['visite_au_port', 'carte_blanche'],
        jouees: ['calme_plat', 'brume', 'quart_inverse', 'avarie_de_cambuse', 'dauphins', 'courrier_du_bord', 'silence_radio'] },
      journal: [
        ligneMerci('2027-11-27', 'sacha', 'hugo', 'Pour le gratin de samedi.'),
        ligne('2027-12-04', 'escale', { point: 'praia', action: 'tenue' }),
        ligne('2027-12-13', 'meteo', { carte: 'silence_radio', action: 'tiree' }),
        ligneMerci('2027-12-14', 'claire', 'sacha', 'Pour avoir tracé la route du retour sur la nappe.'),
        ligneMerci('2027-12-17', 'hugo', 'claire', 'Pour ne pas avoir refait derrière moi.')
      ] } }
  ];

  var DATA = {
    roles: roles, ordreRoles: ordreRoles, pouvoirs: pouvoirs, gestes: gestes, manoeuvres: manoeuvres,
    regles: regles, mercisExemples: mercisExemples, initiativesExemples: initiativesExemples,
    permissions: permissions, ordrePermissions: ordrePermissions,
    meteo: meteo, paquetDefaut: paquetDefaut, paquetTraversee2: paquetTraversee2,
    escales: escales, defis: defis, caps: caps, routes: routes,
    calendrier: calendrier, relachesDeLAnnee: relachesDeLAnnee, effacement: effacement, erreurs: erreurs,
    familles: { morel: morel, garnier: garnier }, modeles: modeles, reglagesParFamille: reglagesParFamille,
    recit: recit, allerA: allerA, correctifs: correctifs,
    tailles: ['S', 'M', 'L', 'XL'],
    joursLongs: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
    joursCourts: ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'],
    moisLongs: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    moisCourts: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
  };

  racine.FQ_DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) { module.exports = DATA; }
})(typeof window !== 'undefined' ? window : globalThis);
