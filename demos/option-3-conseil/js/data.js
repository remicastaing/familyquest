/* Option 3 — Le Conseil. Données du démonstrateur : famille fictive, catalogues,
   scénario du mode Récit et fiches de la chronique.
   Source : docs/conception/realisation/option-3-dossier.md (sections 3, 7 et 9).
   Script classique : expose `FQ3Data` dans le navigateur et `module.exports` sous Node. */
(function (racine) {
  'use strict';

  var D = {};

  D.J0 = '2027-01-03';
  D.JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  D.TOUS_LES_JOURS = D.JOURS.slice();

  /* ------------------------------------------------------------------ */
  /* Petits vocabulaires (dossier 9.12)                                   */
  /* ------------------------------------------------------------------ */

  D.MARQUES = { fait: 'Fait', pas_fait: 'Pas fait', pas_occasion: 'Pas eu l\'occasion' };
  D.VERDICTS = { tenu: 'Tenu', a_moitie: 'À moitié', pas_tenu: 'Pas tenu', non_dit: 'non dit' };
  D.SORTIES = {
    reduire: { nom: 'Réduire', aide: 'un seuil ou un geste plus petit' },
    deplacer: { nom: 'Déplacer', aide: 'd\'autres jours, un autre moment' },
    allie: { nom: 'Demander un allié', aide: 'un seul rappel, sous la forme convenue' },
    garder: { nom: 'Garder tel quel', aide: 'après un « à moitié » seulement' }
  };
  D.POUCES = { leve: 'D\'accord', plat: 'Je peux vivre avec', baisse: 'Non, et je propose autre chose' };
  D.GENRES_DEMANDE = {
    idee: 'Une idée',
    accord: 'Un accord (un droit contre une responsabilité)',
    question_socle: 'Une question au Socle',
    pas_juste: 'C\'est pas juste',
    autre: 'Autre'
  };
  D.AMORCES = { probleme: 'Il se passe que', demande: 'J\'aimerais que', merci: 'Merci pour' };
  D.ROLES = {
    presidence: { nom: 'Présidence', phrase: 'Dimanche, tu mènes le conseil.' },
    temps: { nom: 'Gardien du temps', phrase: 'Dimanche, tu tiens le sablier et le gong.' },
    scribe: { nom: 'Scribe', phrase: 'Dimanche, tu dictes les décisions et tu choisis le merci du Grand Livre.' },
    hote: { nom: 'Hôte', phrase: 'Cette semaine, tu lis la question du jour ; dimanche, la bougie et le temps doux.' },
    veilleur: { nom: 'Veilleur', phrase: 'Dimanche, tu vérifies que chacun a parlé.' }
  };
  D.ORDRE_ROLES = ['presidence', 'temps', 'scribe', 'hote', 'veilleur'];

  /* Formats du conseil : minutage (A23 à A25), plafond (A26). */
  D.FORMATS = {
    fondateur: {
      nom: 'Conseil fondateur', minutes: 45, plafond: 50,
      temps: [['nom', 3], ['objet', 5], ['socle', 5], ['inventaire', 12], ['roue', 3], ['tempsdoux', 4], ['engagements', 8], ['defi', 3], ['cloture', 2]]
    },
    ordinaire: {
      nom: 'Conseil ordinaire', minutes: 25, plafond: 30,
      temps: [['ouverture', 1], ['mercis', 4], ['bilan', 5], ['defi', 2], ['sujets', 8], ['engagements', 3], ['cloture', 2]]
    },
    court: {
      nom: 'Conseil court', minutes: 15, plafond: 18,
      temps: [['ouverture', 1], ['mercis', 3], ['bilan', 4], ['defi', 1], ['sujets', 4], ['engagements', 1], ['cloture', 1]]
    },
    court_sujet: {
      nom: 'Conseil court à sujet', minutes: 15, plafond: 18,
      temps: [['ouverture', 1], ['mercis', 3], ['sujets', 8], ['engagements', 1], ['cloture', 2]]
    },
    minimal: {
      nom: 'Conseil minimal', minutes: 10, plafond: 12,
      temps: [['ouverture', 1], ['mercis', 3], ['bilan', 4], ['engagements', 2]]
    },
    grand: {
      nom: 'Grand Conseil', minutes: 45, plafond: 50,
      temps: [['ouverture', 1], ['mercis', 4], ['bilan', 5], ['defi', 2], ['saison', 28], ['engagements', 3], ['cloture', 2]]
    },
    eclair: {
      nom: 'Conseil éclair', minutes: 10, plafond: 12,
      temps: [['ouverture', 1], ['sujets', 8], ['cloture', 1]]
    }
  };
  D.NOMS_TEMPS = {
    ouverture: 'Ouverture', mercis: 'Les mercis', bilan: 'Le bilan', nouvelles: 'Les nouvelles', defi: 'Le Défi',
    sujets: 'Les sujets', saison: 'La saison', engagements: 'Les engagements', cloture: 'Clôture',
    nom: 'Le nom', objet: 'Objet, mot-signal, coins', socle: 'Lecture du Socle', inventaire: 'L\'Inventaire',
    roue: 'La Roue', tempsdoux: 'Dix temps doux'
  };
  D.CINQ_PAS = [
    { nom: 'Les faits', minutes: 1, consigne: 'Il se passe que… — une situation, pas une personne ; ni « toujours » ni « jamais ».' },
    { nom: 'Les besoins', minutes: 2, consigne: 'Ce qui compte pour moi, c\'est… — les enfants d\'abord.' },
    { nom: 'Les idées', minutes: 2, consigne: 'Trois idées au moins, dont une de [cadet]. Le Scribe note tout ; personne ne commente.' },
    { nom: 'Le choix', minutes: 2, consigne: 'On écarte ce qui touche au Socle, puis pouces : levé, à plat, baissé.' },
    { nom: 'L\'essai', minutes: 1, consigne: 'Qui fait quoi, dès quand, à quel signe on saura que ça marche, date de revue.' }
  ];
  D.PAGES_SAISON = [
    { nom: 'La charte relue', minutes: 10 },
    { nom: 'L\'Inventaire', minutes: 10 },
    { nom: 'Les fiertés', minutes: 4 },
    { nom: 'Le projet de saison', minutes: 4 }
  ];
  D.ETAPES = {
    amorcage: { nom: 'Amorçage', quand: 'semaines 1 à 4', retire: 'Rien : mode guidé complet, un engagement par personne.', semaine: 1 },
    regime: { nom: 'Régime', quand: 'mois 2 et 3', retire: 'Le texte du Président, dès que chacun a présidé deux fois. Un second engagement devient possible.', semaine: 5 },
    retournee: { nom: 'Tablette retournée', quand: 'mois 4 à 6', retire: 'L\'écran pendant le conseil : le Scribe dicte à la fin, deux minutes. Les encoches, pour qui le veut.', semaine: 14 },
    cahier: { nom: 'Cahier', quand: 'mois 7 à 9', retire: 'La dictée : on écrit dans un cahier, on en photographie la page. Plus de phrases ni de Défi sur la Table.', semaine: 27 },
    memoire: { nom: 'Mémoire', quand: 'mois 10 à 12', retire: 'Le reste : l\'application devient l\'archive rouverte aux Grands Conseils, et l\'imprimeur du Grand Livre.', semaine: 40 }
  };
  D.ORDRE_ETAPES = ['amorcage', 'regime', 'retournee', 'cahier', 'memoire'];
  D.FAMILLES_ENGAGEMENT = { moi: 'pour moi', nous: 'pour nous' };
  D.TYPES = { RI: 'routine individuelle', CC: 'contribution au collectif', PS: 'prosocial', RT: 'rituel', RG: 'régulation' };
  D.PICTOS = {
    patere: 'la patère', chaussures: 'les chaussures', doigt: 'le doigt sur la tablette', cartable: 'le cartable',
    dents: 'la brosse à dents', lit: 'le lit', pyjama: 'le pyjama', livre: 'le livre', assiette: 'l\'assiette',
    gouter: 'le goûter', cahier: 'le cahier', minuteur: 'le minuteur'
  };
  D.TROIS_PHRASES = ['Il s\'est passé…', 'Ça m\'a fait…', 'J\'aurais besoin de…'];
  D.PHRASES_CLES = ['Le conseil est ouvert.', 'Merci de l\'avoir dit.', 'Mets-le à la Boîte.', 'C\'est quand, exactement ?',
    'Tu es sûr de ton seuil ?', 'Ça tient toujours ?', 'Le conseil est levé.'];

  /* ------------------------------------------------------------------ */
  /* 9.1 Engagements, règles et rituels (40 lignes)                       */
  /* forme : E (engagement), R (règle), A (accord), L (geste libre), ou dispositif */
  /* ------------------------------------------------------------------ */
  function e(id, qui, quand, alors, type, forme, occ, seuil, duree) {
    return { id: id, qui: qui, quand: quand, alors: alors, type: type, forme: forme, occasions: occ, seuil: seuil, duree: duree };
  }
  D.ENGAGEMENTS_TYPES = [
    e('e01', '7+', 'je rentre de l\'école', 'j\'accroche mon manteau et je range mes chaussures', 'RI', 'E', 4, 3, '1 min'),
    e('e02', '7+', 'le minuteur de 19 h sonne', 'je prépare mon cartable avec mon plan de route', 'RI', 'E', 4, 3, '5 min'),
    e('e03', '7+', 'je sors de table le matin', 'je me brosse les dents sans qu\'on me le dise', 'RI', 'E', 5, 4, '3 min'),
    e('e04', '8+', 'j\'ai fini mon goûter', 'je sors mon cahier de textes et je fais le premier exercice', 'RI', 'E', 4, 3, '15 min'),
    e('e05', '9+', 'mon réveil sonne', 'je me lève et je m\'habille avant le petit-déjeuner', 'RI', 'E', 5, 4, '10 min'),
    e('e06', '10+', 'c\'est dimanche soir', 'je prépare mes affaires de sport et de musique', 'RI', 'E', 1, 1, '10 min'),
    e('e07', '11+', 'je sors de la douche', 'je mets mon linge au panier et j\'étends ma serviette', 'RI', 'E', 7, 5, '2 min'),
    e('e08', 'Parent', 'je rentre du travail', 'je m\'assois dix minutes avant de toucher à quoi que ce soit', 'RI', 'E', 4, 3, '10 min'),
    e('e09', '7+', 'on appelle pour le dîner', 'je mets les couverts et les verres', 'CC', 'E', 7, 5, '4 min'),
    e('e10', '7+', 'le dîner est fini', 'je débarrasse et j\'essuie la table', 'CC', 'E', 6, 5, '5 min'),
    e('e11', '7+', 'je me lève', 'je nourris le chat ou les poules', 'CC', 'E', 7, 6, '3 min'),
    e('e12', '8+', 'c\'est mercredi', 'je trie le linge propre par personne et je porte ma pile', 'CC', 'E', 1, 1, '10 min'),
    e('e13', '9+', 'le lave-vaisselle a fini', 'je le vide', 'CC', 'E', 4, 3, '6 min'),
    e('e14', '10+', 'c\'est dimanche', 'je prépare l\'entrée ou le dessert', 'CC', 'E', 1, 1, '20 min'),
    e('e15', '11+', 'c\'est jeudi', 'je lance une machine et je l\'étends', 'CC', 'E', 1, 1, '15 min'),
    e('e16', '12', 'c\'est vendredi', 'je fais la liste de courses en ouvrant les placards', 'CC', 'E', 1, 1, '15 min'),
    e('e17', 'Parent', 'c\'est dimanche', 'je cuisine trois dîners d\'avance et j\'affiche les menus', 'CC', 'E', 1, 1, '60 min'),
    e('e18', 'Parent', 'je finis de télétravailler', 'je range mon poste avant 19 h', 'CC', 'E', 3, 3, '5 min'),
    e('e19', 'Parent', 'ce mois-ci', 'je prends tous les rendez-vous médicaux et les papiers d\'école', 'CC', 'E', null, null, '—'),
    e('e20', 'Parent', 'mon enfant a fait', 'je ne refais pas derrière lui', 'CC', 'E', null, null, '—'),
    e('e21', 'Tous', null, 'Chacun porte son assiette et ses couverts au lave-vaisselle', 'CC', 'R', null, null, '30 s'),
    e('e22', 'Tous', null, 'Ce qui traîne par terre dans une pièce commune à 19 h retourne à sa place', 'CC', 'R', null, null, '3 min'),
    e('e23', 'Tous', null, 'Déposer un merci précis dans la Boîte', 'PS', 'L', null, null, '20 s'),
    e('e24', 'Tous', null, 'Guetter les bons coups de la personne tirée au sort', 'PS', 'rituel', null, null, '—'),
    e('e25', '7+', 'mon frère ou ma sœur bloque', 'je demande « tu veux un coup de main ? » avant d\'aider', 'PS', 'E', null, null, '—'),
    e('e26', '9+', 'c\'est mardi soir', 'je lis une histoire au plus jeune', 'PS', 'E', null, null, '10 min'),
    e('e27', 'Tous', null, 'Être l\'allié de quelqu\'un : un seul rappel, sous la forme convenue', 'PS', 'L', null, null, '10 s'),
    e('e28', 'Parent', 'un enfant me parle', 'je pose ce que j\'ai en main et je le regarde', 'PS', 'E', null, null, '—'),
    e('e29', 'Parent', 'je vois un geste d\'entraide', 'je le décris au lieu de le noter (« tu as vu que…, alors tu as… »)', 'PS', 'E', null, null, '—'),
    e('e30', 'Tous', null, 'Tenir son rôle au conseil', 'RT', 'Roue', null, null, '25 min/sem.'),
    e('e31', 'Hôte', null, 'Lire la question du jour au dîner', 'RT', 'rôle', null, null, '30 s'),
    e('e32', 'Parent', 'il est dimanche 18 h', 'je suis à table, quoi qu\'il me reste à faire', 'RT', 'E', 1, 1, '25 min'),
    e('e33', 'Tous', null, 'Dire le mot-signal et aller cinq minutes dans son coin quand le ton monte', 'RG', 'R', null, null, '5 min'),
    e('e34', '7+', 'je sens la colère monter', 'je vais serrer le coussin de mon coin au lieu de pousser', 'RG', 'E', null, null, '—'),
    e('e35', '8+', 'mon minuteur d\'écran sonne', 'j\'éteins moi-même dans la minute', 'RG', 'A', null, null, '—'),
    e('e36', '10+', 'je veux emprunter quelque chose', 'je demande et j\'attends le oui', 'RG', 'R', null, null, '—'),
    e('e37', 'Parent', 'je passe à table le soir', 'je pose mon téléphone dans le panier', 'RG', 'E', 7, 6, '—'),
    e('e38', 'Parent', 'je sens que je vais crier', 'je dis le mot-signal et je sors deux minutes', 'RG', 'E', null, null, '2 min'),
    e('e39', 'Parent', 'j\'ai fait une remarque', 'je n\'en fais pas une seconde : je montre le plan de route', 'RG', 'E', null, null, '—'),
    e('e40', 'Parents', null, 'Aparté des parents : relire le Socle à deux', 'RG', 'rituel mensuel', null, null, '10 min')
  ];

  /* 9.2 Ce que l'on obtient (20 lignes) */
  function o(id, pouvoir, condition, genre) { return { id: id, pouvoir: pouvoir, condition: condition, genre: genre }; }
  D.POUVOIRS = [
    o('o01', 'Ouvrir et lever le conseil, donner la parole, choisir l\'ordre des sujets', 'tenir la Présidence (1 semaine sur 4 à quatre)', 'rôle'),
    o('o02', 'Frapper le gong et couper quiconque, parent compris, quand le sablier est vide', 'être Gardien du temps', 'rôle'),
    o('o03', 'Choisir et illustrer le merci qui entre au Grand Livre', 'être Scribe', 'rôle'),
    o('o04', 'Choisir le temps doux et la boisson du conseil', 'être Hôte', 'rôle'),
    o('o05', 'Lire la question du jour et désigner qui répond le premier', 'être Hôte', 'rôle'),
    o('o06', 'Se choisir un copilote', 'présider avant 8 ans', 'rôle'),
    o('o07', 'Déposer un sujet que le conseil doit traiter sous trois conseils', 'être membre', 'membre'),
    o('o08', 'Poser une question au Socle et recevoir une raison', 'être membre', 'membre'),
    o('o09', 'Lancer une Pause, y compris face à un adulte', 'être membre', 'membre'),
    o('o10', 'Convoquer un conseil éclair', '1 par semaine pour la famille', 'membre'),
    o('o11', 'Bloquer une règle d\'un pouce baissé', 'proposer autre chose', 'membre'),
    o('o12', 'Recevoir un merci précis', 'chaque semaine, par le Guetteur', 'reconnaissance'),
    o('o13', 'Temps doux doublé (20 min) et vignette au Grand Livre', 'Défi tenu', 'reconnaissance'),
    o('o14', 'Tirer la carte Fantaisie', 'être Hôte un conseil sur quatre', 'rôle'),
    o('o15', 'Page d\'acquis au Grand Livre, avec photo et titre choisi', '4 verdicts « tenu »', 'reconnaissance'),
    o('o16', 'Proposer le projet de saison', 'Grand Conseil, par consentement', 'membre'),
    o('o17', 'Lire au lit jusqu\'à 21 h 30 le vendredi et le samedi', 'accord : j\'éteins seul', 'accord'),
    o('o18', 'Aller seul à la boulangerie le dimanche (dès 10 ans)', 'accord : trajet convenu, retour en 15 min', 'accord'),
    o('o19', 'Gérer seul son minuteur d\'écran le week-end', 'accord écrans', 'accord'),
    o('o20', 'Cuisiner le dîner de son choix une fois par mois', 'accord : liste donnée le mercredi, cuisine rangée', 'accord')
  ];

  /* 9.3 Réparations (10 lignes) */
  D.REPARATIONS = [
    { id: 'p01', texte: 'Refaire avec l\'autre ce qui a été défait', quand: 'construction cassée, rangement saccagé' },
    { id: 'p02', texte: 'Rattraper le soir même', quand: 'poste « pour nous » oublié' },
    { id: 'p03', texte: 'Faire le poste de l\'autre le lendemain', quand: 'quelqu\'un a fait à ma place' },
    { id: 'p04', texte: 'Recoller, recoudre ou nettoyer', quand: 'objet abîmé' },
    { id: 'p05', texte: 'Un mot écrit ou dessiné', quand: 'parole blessante' },
    { id: 'p06', texte: 'Dire en une phrase ce qu\'on fera autrement', quand: 'récidive' },
    { id: 'p07', texte: 'Offrir un service choisi par l\'autre parmi trois que je propose', quand: 'tort sans objet à réparer' },
    { id: 'p08', texte: 'Céder son tour (film, place, rôle d\'Hôte)', quand: 'tour pris de force' },
    { id: 'p09', texte: 'Rendre le lendemain, minuté, le temps promis et non donné', quand: 'adulte' },
    { id: 'p10', texte: 'S\'excuser avant le coucher, sans « mais »', quand: 'adulte qui a crié' }
  ];

  /* 9.4 Défis types (18 lignes) */
  function dc(id, texte, cible, parJour, unite) { return { id: id, texte: texte, mode: 'cible', cible: cible, parJour: parJour, etapes: null, unite: unite || null }; }
  function de(id, texte, etapes) { return { id: id, texte: texte, mode: 'etapes', cible: etapes.length, parJour: null, etapes: etapes }; }
  D.DEFIS = [
    dc('d01', 'Cinq dîners tous ensemble avec la question du jour', 5, 1),
    dc('d02', 'Trois soirées jeu sans écran', 3, 1),
    dc('d03', 'Quatre départs à l\'école sans courir', 4, 1),
    de('d04', 'Un objet utile fabriqué ensemble', ['mesurer', 'préparer', 'assembler', 'installer']),
    dc('d05', 'Six chapitres d\'un roman lu à voix haute', 6, 2),
    dc('d06', 'Six soirées téléphones au panier', 6, 1),
    dc('d07', 'Trois petits-déjeuners pris assis, tous ensemble', 3, 1),
    dc('d08', 'Quatre soirs où le salon est rangé à 19 h', 4, 1),
    dc('d09', 'Trois promenades d\'une demi-heure, à pied ou à vélo', 3, 1),
    de('d10', 'Un gâteau fait à quatre mains', ['choisir la recette', 'faire les courses', 'préparer', 'partager']),
    dc('d11', 'Dix objets donnés, réparés ou recyclés', 10, 10),
    dc('d12', 'Cinq soirs où toutes les lumières sont éteintes à l\'heure, adultes compris', 5, 1),
    de('d13', 'Un repas cuisiné par les enfants', ['choisir le menu', 'cuisiner', 'servir']),
    dc('d14', 'Trente minutes de musique jouée ou chantée ensemble', 30, 30, 'minutes'),
    dc('d15', 'Quatre recettes nouvelles goûtées par tout le monde', 4, 1),
    de('d16', 'Une pièce triée de fond en comble', ['vider', 'trier', 'donner', 'nettoyer', 'ranger']),
    dc('d17', 'Sept questions du jour, sept réponses de chacun', 7, 1),
    dc('d18', 'Trois soirées « histoire de famille » : un adulte raconte un souvenir d\'enfance', 3, 1)
  ];

  /* 9.5 La charte : modèles du Socle, modèles de règles */
  D.SOCLE_MODELES = [
    { id: 's1', domaine: 'sécurité', texte: 'On s\'attache en voiture, on porte un casque à vélo, on dit où l\'on va.', raison: 'La sécurité ne se vote pas.' },
    { id: 's2', domaine: 'santé', texte: 'Soirs d\'école, lumière éteinte à 20 h 30 (7-8 ans), 21 h (9-10), 21 h 30 (11-12).', raison: 'Le sommeil ; l\'heure où l\'on se prépare se négocie.' },
    { id: 's3', domaine: 'scolarité', texte: 'On va à l\'école et les devoirs sont faits.', raison: 'Où, quand et avec qui se négocie.' },
    { id: 's4', domaine: 'intégrité', texte: 'Ni coups, ni insultes, ni moqueries qui blessent, adultes compris ; le conseil ne punit personne.', raison: 'Chacun doit être en sûreté chez lui.' },
    { id: 's5', domaine: 'charges d\'adulte', texte: 'Argent, travail, logement, calendrier de garde : les adultes décident, après avoir écouté.', raison: 'Ce sont des charges d\'adulte.' },
    { id: 's6', domaine: 'écrans', texte: 'Écrans : pas avant l\'école, pas la nuit dans les chambres, contenus de son âge, plafond fixé par les adultes.', raison: 'Santé et loi ; la répartition se négocie.' },
    { id: 's7', domaine: 'conseil', texte: 'On vient au conseil ; on a le droit de s\'y taire.', raison: 'Comme au dîner : la présence, pas la parole.' }
  ];
  D.SOCLE_FAMILLE = [
    { id: 'k1', modele: 's1', domaine: 'sécurité', texte: 'On s\'attache en voiture, on porte un casque à vélo, on dit où l\'on va.', raison: 'La sécurité ne se vote pas.' },
    { id: 'k2', modele: 's2', domaine: 'santé', texte: 'Soirs d\'école, lumière éteinte à 20 h 30 pour Noé, à 21 h pour Inès.', raison: 'Le sommeil ; l\'heure où l\'on se prépare se négocie.', differencie: true },
    { id: 'k3', modele: 's3', domaine: 'scolarité', texte: 'On va à l\'école et les devoirs sont faits.', raison: 'Où, quand et avec qui se négocie.' },
    { id: 'k4', modele: 's4', domaine: 'intégrité', texte: 'Ni coups, ni insultes, ni moqueries qui blessent, adultes compris ; le conseil ne punit personne.', raison: 'Chacun doit être en sûreté chez lui.' },
    { id: 'k6', modele: 's6', domaine: 'écrans', texte: 'Écrans des enfants : le week-end seulement, jamais la nuit dans la chambre, contenus de leur âge ; au plus deux sessions de 45 minutes par week-end et par enfant.', raison: 'Santé et loi ; la répartition se négocie.' },
    { id: 'k7', modele: 's7', domaine: 'conseil', texte: 'On vient au conseil ; on a le droit de s\'y taire.', raison: 'Comme au dîner : la présence, pas la parole.' }
  ];
  D.REGLES_MODELES = [
    { id: 'rm1', texte: 'Ni téléphone ni tablette à table, pour personne ; panier dans l\'entrée.', rappel: 'On tend le panier.', signe: 'aucun écran sur la table au dîner' },
    { id: 'rm2', texte: 'Avant de mettre à la Boîte un sujet qui touche quelqu\'un, on lui en parle une fois.', rappel: '« Tu lui en as parlé ? »', signe: 'chaque sujet qui touche quelqu\'un porte la case « je lui en ai parlé »', effet: 'parler_dabord' }
  ];

  /* 9.6 Cartes Fantaisie (12 cartes) */
  D.FANTAISIES = [
    { id: 'f01', titre: 'Pique-nique', texte: 'Ce conseil se tient par terre, sur une couverture, en pique-nique.', precision: 'la bougie reste sur la table basse' },
    { id: 'f02', titre: 'À voix basse', texte: 'Ce conseil se chuchote, gong compris.', precision: 'le Gardien du temps effleure le gong' },
    { id: 'f03', titre: 'En marche', texte: 'On tient conseil en marchant jusqu\'au parc et retour.', precision: 'le Scribe dicte au retour ; pas de bougie' },
    { id: 'f04', titre: 'Chapeaux', texte: 'Chacun vient coiffé d\'un chapeau, et le garde.', precision: null },
    { id: 'f05', titre: 'Invité d\'honneur', texte: 'On invite un grand-parent ou une peluche : il écoute, reçoit un merci, ne vote pas.', precision: 'l\'invité s\'assoit à côté de l\'Hôte' },
    { id: 'f06', titre: 'Aux chandelles', texte: 'On éteint les lampes : séance aux chandelles.', precision: 'la tablette passe en luminosité basse (simulé dans ce démonstrateur)' },
    { id: 'f07', titre: 'Cabane', texte: 'Le conseil se tient sous une cabane de draps.', precision: 'à monter avant 18 h, par l\'Hôte et un aide' },
    { id: 'f08', titre: 'Temps doux d\'abord', texte: 'Aujourd\'hui, on joue avant de siéger.', precision: 'la durée du temps doux ne change pas' },
    { id: 'f09', titre: 'Debout', texte: 'Personne ne s\'assoit : conseil debout autour de la table.', precision: null },
    { id: 'f10', titre: 'En chantant', texte: 'L\'ouverture et la clôture se chantent, sur l\'air que choisit le Président.', precision: 'les formules restent les mêmes' },
    { id: 'f11', titre: 'Dehors', texte: 'Balcon, cour ou jardin : on siège dehors.', precision: 'repli à l\'intérieur s\'il pleut' },
    { id: 'f12', titre: 'Chaises musicales', texte: 'Chacun change de place : personne ne s\'assoit à sa place habituelle.', precision: 'la Table affiche les places du jour' }
  ];

  /* 9.7 Questions du jour (42) : question du jour = QUESTIONS[(date − J0) mod 42] */
  D.QUESTIONS = [
    'Quel est ton moment préféré d\'un dimanche ?',
    'Qu\'est-ce qui t\'a surpris aujourd\'hui ?',
    'Qu\'est-ce qui t\'a fait rire aujourd\'hui ?',
    'Si tu pouvais apprendre une chose en une nuit, laquelle ?',
    'Qu\'as-tu trouvé difficile aujourd\'hui, et qu\'as-tu fait ?',
    'Quel endroit de la maison préfères-tu, et pourquoi ?',
    'Avec qui aimerais-tu passer une journée entière ?',
    'Qu\'est-ce que tu attends de la semaine qui vient ?',
    'Quelle question aimerais-tu poser à un animal ?',
    'Quel plat aimerais-tu apprendre à cuisiner ?',
    'Qu\'est-ce qui était mieux aujourd\'hui qu\'hier ?',
    'Qu\'est-ce que tu sais faire que personne ici ne sait ?',
    'Qu\'est-ce que tu aimerais savoir sur l\'enfance de tes parents ?',
    'Quel est le meilleur moment de ta journée ?',
    'Si tu étais invisible une heure, que ferais-tu ?',
    'Qu\'est-ce qui te repose vraiment ?',
    'Quelle règle changerais-tu à l\'école ou au travail ?',
    'Quel objet garderais-tu toute ta vie ?',
    'Qu\'est-ce que quelqu\'un a fait pour toi aujourd\'hui ?',
    'Quelle invention manque au monde ?',
    'Quel est ton mot préféré, et pourquoi ?',
    'Qu\'est-ce que tu aimerais que l\'on fasse plus souvent, nous quatre ?',
    'Quel est le plus beau cadeau que tu aies fait à quelqu\'un ?',
    'Quelle chanson te met de bonne humeur ?',
    'À quoi as-tu pensé sur le chemin, ce matin ?',
    'Qu\'est-ce que tu as vu de beau aujourd\'hui ?',
    'Si la famille avait une devise, laquelle ?',
    'Quel est ton plus vieux souvenir ?',
    'Si l\'on pouvait inviter n\'importe qui à dîner, qui ?',
    'Qu\'est-ce que tu as changé d\'avis récemment ?',
    'Quel bruit de la maison aimes-tu ? Lequel t\'agace ?',
    'Qu\'est-ce que tu faisais à mon âge ? (les enfants interrogent les adultes)',
    'Quel livre ou quel film voudrais-tu que tout le monde connaisse ?',
    'De quoi as-tu eu peur, petit, qui ne te fait plus peur ?',
    'Qu\'est-ce qui te donne du courage ?',
    'Si tu dessinais la journée d\'aujourd\'hui, que mettrais-tu au milieu ?',
    'Quelle question aimerais-tu qu\'on te pose plus souvent ?',
    'Qu\'est-ce qui t\'a demandé de la patience aujourd\'hui ?',
    'Où aimerais-tu te réveiller demain matin ?',
    'Quel métier aimerais-tu essayer une seule journée ?',
    'Qu\'est-ce que tu as appris d\'une erreur ?',
    'De quoi es-tu content cette semaine ?'
  ];

  /* 9.8 Les cartes de l'Inventaire (48 cartes, huit domaines de six) */
  var DOMAINES = ['Repas', 'Cuisine', 'Linge', 'Maison', 'Enfants et école', 'Papiers et agenda', 'Entretenir', 'Dehors et vivant'];
  var CARTES = [
    'Décider des menus', 'Faire les courses', 'Cuisiner le dîner', 'Petit-déjeuner et goûters', 'Mettre la table', 'Débarrasser et essuyer la table',
    'Remplir et lancer le lave-vaisselle', 'Vider le lave-vaisselle', 'Laver les casseroles à la main', 'Plan de travail et plaques', 'Descendre les poubelles', 'Tri et verre',
    'Lancer les machines', 'Étendre et dépendre', 'Plier et trier par personne', 'Porter les piles dans les chambres', 'Changer les draps', 'Repasser ou recoudre',
    'Aspirateur et sols', 'Poussière et vitres', 'Salle de bains et toilettes', 'Ranger le salon le soir', 'Aérer et faire les lits', 'Arroser les plantes',
    'Préparer le cartable du plus jeune', 'Suivre les devoirs et les cahiers', 'Trajets d\'école', 'Trajets d\'activités', 'Affaires de sport et de musique', 'Coucher : histoire et lumière',
    'Rendez-vous médicaux', 'Papiers d\'école et de cantine', 'Factures et comptes', 'Anniversaires et cadeaux', 'Vacances et week-ends', 'Messages de l\'école et des parents',
    'Ampoules, piles, petites réparations', 'Tablette, ordinateur, box', 'Vêtements et chaussures à racheter', 'Trier jouets et vêtements trop petits', 'Pharmacie de la maison', 'Vélos et trottinettes',
    'Nourrir l\'animal', 'Litière, cage ou poulailler', 'Sortir le chien', 'Jardin', 'Voiture : plein, lavage, contrôle', 'Bois, neige, entrée'
  ];
  D.INVENTAIRE = CARTES.map(function (titre, i) {
    return { id: 'c' + (i < 9 ? '0' : '') + (i + 1), domaine: DOMAINES[Math.floor(i / 6)], titre: titre };
  });
  D.DOMAINES_INVENTAIRE = DOMAINES;
  /* Répartition des Benali-Rousseau au relevé de J0 : S Samia, T Thomas, I Inès, N Noé, - écartée. */
  var J0_INV = 'STSSTS' + 'TT-STT' + 'SSSIS-' + 'T-SI-N' + 'ISTSIS' + 'SSTSTS' + 'TTSS--' + '------';
  D.INVENTAIRE_J0 = { cartes: {}, ecartees: [] };
  D.INVENTAIRE.forEach(function (c, i) {
    var l = J0_INV.charAt(i);
    if (l === '-') D.INVENTAIRE_J0.ecartees.push(c.id);
    else D.INVENTAIRE_J0.cartes[c.id] = { S: 'samia', T: 'thomas', I: 'ines', N: 'noe' }[l];
  });

  /* 9.9 Temps doux */
  D.TEMPS_DOUX_FAMILLE = ['bataille corse', 'Uno', 'cache-cache dans le noir', 'Dobble', 'mime des animaux', 'mikado',
    'dessin à quatre mains', 'billes dans le couloir', 'blind test de Papa', 'Qui est-ce ?'];
  D.TEMPS_DOUX_SUGGESTIONS = ['Lego à quatre', 'les sept familles', 'le jeu du dictionnaire', 'un puzzle à continuer', 'dessiner c\'est gagné',
    'ni oui ni non', 'la danse des statues', 'le pendu', 'origami', 'une histoire à la ronde, une phrase chacun',
    'pétanque dans le couloir avec des chaussettes'];

  /* 9.10 Textes du Président. Entre crochets : ce que l'interface remplit. Entre astérisques : un geste, non lu. */
  D.TEXTES_PRESIDENT = {
    ouverture: '« [hote], tu peux allumer la bougie. Les téléphones vont au panier. » *Tu attends la flamme.* « Ce soir : les mercis, le bilan, le Défi, puis [sujets], et nos engagements. Le conseil est ouvert. »',
    mercis: '« Les mercis. Je donne [objet] à [premier]. Tu dis qui tu guettais, puis ton merci. On écoute, on ne répond pas. » *Quand l\'objet a fait le tour :* « [mercisBoite] [scribe], lequel gardes-tu pour le Grand Livre ? »',
    bilan: '« Le bilan. Chacun lit son engagement et dit son verdict : tenu, à moitié, ou pas tenu. [premierBilan] commence. Nous répondons seulement : “Merci de l\'avoir dit.” »',
    defi: '« Le Défi. Le compteur dit : [compteur]. » *Tu lis ce qui s\'affiche : “Défi tenu” ou “Défi non tenu”.* [bougeotte]',
    sujets_probleme: '« Le sujet : [sujet]. [scribe], tu relis les faits. Ensuite, les besoins, les enfants d\'abord ; puis les idées, trois au moins ; puis les pouces ; puis l\'essai. »',
    sujets_demandes: '« Les demandes. [auteur] présente la sienne ; nous avons quatre minutes. »',
    sujets_revue: '« La règle à l\'essai : [regle] Pouces ? »',
    sujets_aucun: '« Pas de sujet ce soir. La Boîte est vide : c\'est une bonne nouvelle. »',
    engagements: '« Nos engagements. Chacun garde, ajuste ou change. Deux questions seulement sont permises : “C\'est quand, exactement ?” et “Tu es sûr de ton seuil ?” » *Puis :* « Qui propose un Défi ? » *Puis :* « On tire les Guetteurs. Chacun regarde sa carte, seul. »',
    cloture: '« [scribe], tu relis les décisions. » *Après la lecture :* « Chacun signe du doigt. [hote], quel temps doux ? » *Enfin :* « Le conseil est levé. »',
    minimal_ouverture: '« [hote], la bougie. Les téléphones au panier. Ce soir, conseil minimal : les mercis, le bilan, nos engagements. Le conseil est ouvert. »',
    minimal_engagements: '« Nos engagements : chacun garde, ajuste ou change. » *Puis :* « Chacun signe. Le conseil est levé. »',
    saison: '« La saison. D\'abord la charte : je lis chaque règle, nous disons “on garde” ou “on retire”. Ensuite l\'Inventaire, puis la fierté de chacun, puis le projet de saison. »',
    nouvelles: '« Les nouvelles. Chacun dit en une minute ce qui s\'est passé pour lui depuis le dernier conseil. Pas de verdict aujourd\'hui. »',
    eclair_ouverture: '« Conseil éclair : un seul sujet, dix minutes. Le conseil est ouvert. »',
    quitte: '« [parti] a quitté la table. Nous passons en conseil minimal. Rien de ce qui le concerne ne sera décidé sans lui. »',
    sablier_vide: '*Au Gardien du temps :* « Gong. » *Au Président :* « Merci. La parole passe à [suivant]. »',
    socle: '*À l\'adulte :* « Ceci touche au Socle : [regle]. Voici pourquoi : … » *Le motif est noté au Grand Livre.*'
  };
  D.RAPPELS_TITRES = {
    ouverture: 'La bougie, le panier, l\'ordre du jour.',
    mercis: 'Chaque Guetteur dit qui il guettait, puis son merci.',
    bilan: 'Chacun lit son engagement et dit son verdict.',
    nouvelles: 'Chacun dit ses nouvelles, en une minute.',
    defi: 'On regarde le compteur : tenu ou non.',
    sujets: 'Un problème en cinq pas, ou deux demandes.',
    saison: 'La charte, l\'Inventaire, les fiertés, le projet.',
    engagements: 'Chacun garde, ajuste ou change.',
    cloture: 'Le Scribe relit, chacun signe, l\'Hôte choisit le temps doux.'
  };

  /* 9.11 Fiches « comment le dire » (12) */
  D.FICHES = [
    { id: 'h01', quand: 'Il y a pensé seul', dire: '« Tu l\'as vu tout seul, ton dessin. »', plutot: '« Bravo, tu es un champion ! »' },
    { id: 'h02', quand: 'Il refuse ce soir (engagement)', dire: '« C\'est le tien. Tu notes “pas fait”, ou tu le fais plus tard ? »', plutot: 'insister, menacer, faire à sa place' },
    { id: 'h03', quand: 'Il refuse ce soir (Socle)', dire: '« Ils seront faits. Avant ou après le bain ? »', plutot: 'rouvrir la discussion sur le quoi' },
    { id: 'h04', quand: 'Une encoche de trop', dire: '« Une encoche, c\'est quand c\'est fait. Tu le diras dimanche. Le verdict, c\'est toi. »', plutot: 'vérifier, corriger sa ligne' },
    { id: 'h05', quand: 'Un verdict qui vous étonne', dire: '« Merci de l\'avoir dit. »', plutot: '« Tu es sûr ? Moi j\'ai vu que… »' },
    { id: 'h06', quand: '« C\'est pas juste »', dire: '« Mets-le à la Boîte : on fera la pesée dimanche. »', plutot: 'trancher sur-le-champ' },
    { id: 'h07', quand: 'Le ton monte', dire: 'le mot-signal, puis : « Cinq minutes, chacun dans son coin. »', plutot: 'chercher qui a commencé' },
    { id: 'h08', quand: 'Après la Pause', dire: 'écouter les trois phrases sans trancher : « J\'ai entendu. »', plutot: 'donner raison à l\'un' },
    { id: 'h09', quand: 'L\'aîné fait à la place du cadet', dire: '« C\'est le sien. »', plutot: '« Laisse-le se débrouiller ! »' },
    { id: 'h10', quand: 'Le signe d\'un accord manque', dire: '« C\'est ton accord. Il est suspendu jusqu\'à dimanche ; on en reparle au conseil. »', plutot: 'inventer une punition' },
    { id: 'h11', quand: 'Il fixe son seuil', dire: '« Une marge, ce n\'est pas tricher, c\'est se connaître. »', plutot: '« Tu peux faire mieux que ça. »' },
    { id: 'h12', quand: 'Un geste d\'entraide', dire: 'le décrire : « Tu as vu qu\'il bloquait, alors tu t\'es assise à côté. » — ou ne rien dire', plutot: 'le noter, le compter, le récompenser' }
  ];

  /* 9.13 Familles d'exemple pour l'aperçu de la Roue (lecture seule) */
  D.FAMILLES_EXEMPLES = [
    {
      nom: 'Élodie Garnier et Tom', note: 'Deux paires, Présidence + Hôte et Temps + Scribe, échangées chaque semaine ; pas de Guetteur secret.',
      membres: [{ id: 'elodie', prenom: 'Élodie', age: 36, gestes: 'roue' }, { id: 'tom', prenom: 'Tom', age: 9, gestes: 'roue' }]
    },
    {
      nom: 'Les Benali-Rousseau sans Thomas', note: 'Présidence, Temps + Hôte, Scribe : c\'est ce que donne la Roue un dimanche où Thomas est absent.',
      membres: [{ id: 'noe', prenom: 'Noé', age: 7, gestes: 'roue' }, { id: 'ines', prenom: 'Inès', age: 10, gestes: 'roue' }, { id: 'samia', prenom: 'Samia', age: 39, gestes: 'roue' }]
    },
    {
      nom: 'Les Petit-Diallo, semaine creuse', note: '« Petit conseil » du lundi : Présidence, Temps + Hôte, Scribe.',
      membres: [{ id: 'karim', prenom: 'Karim', age: 44, gestes: 'roue' }, { id: 'ilyes', prenom: 'Ilyès', age: 10, gestes: 'roue' }, { id: 'sophie', prenom: 'Sophie', age: 40, gestes: 'roue' }]
    },
    {
      nom: 'Les Petit-Diallo, semaine pleine', note: 'Cinq rôles, avec le Veilleur. Emma, réglée sur « toujours », échange son rôle avec l\'Hôte chaque fois que la Roue ne lui donne ni le Temps ni l\'Hôte.',
      membres: [{ id: 'jules', prenom: 'Jules', age: 12, gestes: 'roue' }, { id: 'emma', prenom: 'Emma', age: 8, gestes: 'toujours' }, { id: 'karim', prenom: 'Karim', age: 44, gestes: 'roue' },
        { id: 'ilyes', prenom: 'Ilyès', age: 10, gestes: 'roue' }, { id: 'sophie', prenom: 'Sophie', age: 40, gestes: 'roue' }]
    },
    {
      nom: 'Les Lefèvre', note: 'Zoé, réglée sur « garanti » : jamais deux semaines de suite sans rôle à gestes.',
      membres: [{ id: 'lena', prenom: 'Léna', age: 12, gestes: 'roue' }, { id: 'malo', prenom: 'Malo', age: 9, gestes: 'roue' }, { id: 'zoe', prenom: 'Zoé', age: 6, gestes: 'garanti' },
        { id: 'aurelie', prenom: 'Aurélie', age: 38, gestes: 'roue' }, { id: 'david', prenom: 'David', age: 42, gestes: 'roue' }]
    }
  ];

  /* ------------------------------------------------------------------ */
  /* État d'avant J0 : les quatre membres, rien d'autre (dossier 3.2)     */
  /* ------------------------------------------------------------------ */
  D.ETAT_AVANT_J0 = {
    version: 1,
    graine: 3, tirages: 0,
    date: '2026-12-17',
    semaine: 0,
    conseilsTenus: 0, conseilsASujets: 0, conseilsDepuisFantaisie: 0,
    prochainConseil: null,
    famille: {
      id: 'benali-rousseau', nomDuConseil: null, objetDeParole: null, motSignal: null,
      creneau: { jour: 'dimanche', heure: '18:00' },
      fondation: { date: '2027-01-03', heure: '17:30' },
      places: ['thomas', 'samia', 'noe', 'ines'],
      codeAdultes: '1234'
    },
    membres: [
      { id: 'thomas', prenom: 'Thomas', age: 40, statut: 'adulte', couleur: '#3F6C8F', embleme: 'de', coin: null, gestes: 'roue', presidences: 0, gardeSesEncoches: true, planDeRoute: [] },
      { id: 'samia', prenom: 'Samia', age: 39, statut: 'adulte', couleur: '#7A4E7E', embleme: 'fougere', coin: null, gestes: 'roue', presidences: 0, gardeSesEncoches: true, planDeRoute: [] },
      { id: 'ines', prenom: 'Inès', age: 10, statut: 'enfant', couleur: '#2F7A64', embleme: 'plume', coin: null, gestes: 'roue', presidences: 0, gardeSesEncoches: true, planDeRoute: [] },
      { id: 'noe', prenom: 'Noé', age: 7, statut: 'enfant', couleur: '#B5562B', embleme: 'fusee', coin: null, gestes: 'roue', presidences: 0, gardeSesEncoches: true, planDeRoute: [] }
    ],
    reglages: { formatParDefaut: 'ordinaire', bougeotte: true, encochesSurLaTable: true, aideAuPresident: 'auto', notification: true, vitesseSabliers: 20 },
    roue: { ordre: [], cran: 0, sansGesteLaSemaineDerniere: [] },
    engagements: [],
    defi: null,
    boite: [],
    guetteurs: {},
    charte: {
      socle: [],
      cadreEcrans: { sessionsParWeekEnd: 2, dureeMin: 45, defautMin: 30 },
      regles: [], accords: [], articlesDesAges: [], questionsAuSocle: [], usagesDuSocle: []
    },
    inventaire: { cartes: {}, ecartees: [], releves: [] },
    tempsDoux: [],
    saison: { numero: 1, projet: null, fiertes: {} },
    grandLivre: [],
    dimanches: [],
    presence: { absences: [], vacances: null },
    effacement: { etape: 'amorcage', conseilsDeSuite: 0, sautesDeSuite: 0, questionPosee: false, questionEnAttente: false, etapeProposee: null, livreCommande: false },
    conseil: null,
    pause: null,
    pausesDeLaSemaine: [],
    eclairCetteSemaine: false,
    grandConseilDu: false,
    carteFantaisie: null,
    questionsLues: [],
    compteurs: { boite: 0, regle: 0, accord: 0, article: 0, question: 0, engagement: 0 },
    journal: []
  };

  racine.FQ3Data = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);

/* ====================================================================== */
/* Seconde partie : la chronique des Benali-Rousseau.                      */
/* Scénario du mode Récit (35 pas, dossier 7.2) et fiches de semaine (7.3). */
/* Les semaines 2 à 26 sont ajoutées pour le démonstrateur, compatibles     */
/* avec le récit du document de l'option.                                   */
/* ====================================================================== */
(function (racine) {
  'use strict';
  var D = racine.FQ3Data;
  var SEPT = D.TOUS_LES_JOURS.slice();
  var ECOLE4 = ['lundi', 'mardi', 'jeudi', 'vendredi'];

  /* 7.4 Les engagements de la chronique */
  D.ENGAGEMENTS_CHRONIQUE = {
    t1: { id: 't1', membre: 'thomas', quand: 'je passe à table le soir', alors: 'je pose mon téléphone dans le panier', famille: 'nous', type: 'RG', mode: 'compte', jours: SEPT, seuil: 6, critere: 'téléphone dans le panier avant de m\'asseoir', dureeMin: null, catalogue: 'e37' },
    t1b: { id: 't1b', membre: 'thomas', quand: 'Noé me tend le panier', alors: 'j\'y pose mon téléphone jusqu\'au dessert', famille: 'nous', type: 'RG', mode: 'compte', jours: SEPT, seuil: 5, critere: 'téléphone dans le panier jusqu\'au dessert', dureeMin: null, catalogue: 'e37' },
    t2: { id: 't2', membre: 'thomas', quand: 'je finis de télétravailler', alors: 'je range mon poste avant 19 h', famille: 'nous', type: 'CC', mode: 'compte', jours: ['lundi', 'mercredi', 'vendredi'], seuil: 3, critere: 'câbles enroulés, écran éteint, table dégagée', dureeMin: 5, catalogue: 'e18' },
    s1: { id: 's1', membre: 'samia', quand: 'je rentre du collège', alors: 'je m\'assois dix minutes avec un thé avant de toucher à quoi que ce soit', famille: 'moi', type: 'RI', mode: 'compte', jours: ECOLE4, seuil: 3, critere: 'assise, thé servi, dix minutes au minuteur', dureeMin: 10, catalogue: 'e08' },
    s2: { id: 's2', membre: 'samia', quand: 'un enfant a fait', alors: 'je ne refais pas derrière lui', famille: 'nous', type: 'CC', mode: 'ressenti', jours: [], seuil: 0, critere: 'le lit, la table ou le cartable restent comme l\'enfant les a laissés', dureeMin: null, catalogue: 'e20' },
    i1: { id: 'i1', membre: 'ines', quand: 'le dîner est fini', alors: 'je débarrasse et j\'essuie la table', famille: 'nous', type: 'CC', mode: 'compte', jours: SEPT, seuil: 7, critere: 'plus rien sur la table, éponge passée', dureeMin: 5, catalogue: 'e10' },
    i2: { id: 'i2', membre: 'ines', quand: 'je vois Noé faire quelque chose de travers', alors: 'je compte jusqu\'à dix et je ne dis rien, sauf danger', famille: 'nous', type: 'RG', mode: 'ressenti', jours: [], seuil: 0, critere: 'je n\'ai rien dit, ou j\'ai attendu dix', dureeMin: null, catalogue: null },
    i4: { id: 'i4', membre: 'ines', quand: 'j\'ai fini mes devoirs', alors: 'je lis vingt minutes pour moi, sans rien ranger avant', famille: 'moi', type: 'RI', mode: 'compte', jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], seuil: 4, critere: 'vingt minutes au minuteur, livre en main', dureeMin: 20, catalogue: null },
    n1: { id: 'n1', membre: 'noe', quand: 'je rentre de l\'école', alors: 'j\'accroche mon manteau et je range mes chaussures', famille: 'moi', type: 'RI', mode: 'compte', jours: ECOLE4, seuil: 3, critere: 'manteau à la patère, chaussures dans le meuble', dureeMin: 1, catalogue: 'e01' },
    n2: { id: 'n2', membre: 'noe', quand: 'on appelle pour le dîner', alors: 'je mets les couverts et les verres', famille: 'nous', type: 'CC', mode: 'compte', jours: ['lundi', 'mardi', 'jeudi', 'vendredi', 'samedi'], seuil: 3, critere: 'couverts, verres, eau, pain', dureeMin: 4, catalogue: 'e09' },
    n3: { id: 'n3', membre: 'noe', quand: 'le minuteur de 19 h sonne', alors: 'je prépare mon cartable avec mon plan de route', famille: 'moi', type: 'RI', mode: 'compte', jours: ['dimanche', 'lundi', 'mercredi', 'jeudi'], seuil: 3, critere: 'cartable fermé, posé près de la porte', dureeMin: 5, catalogue: 'e02' },
    n4: { id: 'n4', membre: 'noe', quand: 'quelqu\'un cuisine', alors: 'je fais mes devoirs à la table de la cuisine', famille: 'moi', type: 'RI', mode: 'compte', jours: ECOLE4, seuil: 3, critere: 'cahier ouvert sur la table de la cuisine, devoirs faits', dureeMin: 15, catalogue: null }
  };
  var E = D.ENGAGEMENTS_CHRONIQUE;
  function formuler(id, plus) {
    /* `nature` (RI, CC, PS, RT, RG) évite la collision avec la clé `type` de l'événement. */
    var ev = {}, k;
    for (k in E[id]) ev[k] = E[id][k];
    for (k in (plus || {})) ev[k] = plus[k];
    ev.nature = E[id].type; ev.type = 'engagement_formuler';
    return ev;
  }

  /* 7.5 Les dépôts de la chronique */
  function depot(id, le, auteur, type, genre, support, texte, plus) {
    var d = { type: 'boite_deposer', id: id, le: le, auteur: auteur, genreDePapier: type, genre: genre, support: support, texte: texte };
    for (var k in (plus || {})) d[k] = plus[k];
    return d;
  }
  D.DEPOTS = {
    b1: depot('b1', '2027-01-05', 'ines', 'probleme', null, 'dessin', 'Il se passe que des Lego sont de mon côté de la chambre.', { dessin: 'lego' }),
    b2: depot('b2', '2027-01-08', 'noe', 'probleme', null, 'dessin', 'Il se passe qu\'on touche à mes constructions pas finies.', { dessin: 'fusee' }),
    b3: depot('b3', '2027-01-09', 'thomas', 'probleme', null, 'texte', 'Il se passe que le choix du film du samedi dure plus longtemps que le film.'),
    b5: depot('b5', '2027-01-20', 'ines', 'demande', 'accord', 'texte', 'J\'aimerais lire au lit jusqu\'à 21 h 30 le vendredi et le samedi.'),
    b6: depot('b6', '2027-01-21', 'noe', 'demande', 'question_socle', 'voix', 'Pourquoi j\'éteins à 20 h 30 et Inès à 21 h ?', { socle: 'k2' }),
    b7a: depot('b7a', '2027-01-26', 'samia', 'probleme', null, 'texte', 'Il se passe qu\'on s\'appelle d\'un bout à l\'autre de l\'appartement.'),
    b7b: depot('b7b', '2027-02-03', 'ines', 'demande', 'accord', 'texte', 'J\'aimerais lancer moi-même le minuteur des écrans du week-end. Noé aussi.'),
    b7c: depot('b7c', '2027-02-06', 'noe', 'demande', 'idee', 'dessin', 'J\'aimerais qu\'on joue aux Lego à quatre après le conseil.', { dessin: 'lego' }),
    b7d: depot('b7d', '2027-02-10', 'thomas', 'demande', 'autre', 'texte', 'J\'aimerais avancer le conseil à 17 h 30.'),
    b7: depot('b7', '2027-02-15', 'ines', 'probleme', null, 'texte', 'Il se passe que le dentifrice reste ouvert.'),
    b8: depot('b8', '2027-02-17', 'ines', 'probleme', null, 'texte', 'Il se passe que quelqu\'un chante pendant mes devoirs.'),
    b9: depot('b9', '2027-02-19', 'ines', 'probleme', null, 'texte', 'Il se passe que des chaussettes sont sous mon lit.'),
    b10: depot('b10', '2027-02-25', 'samia', 'probleme', null, 'texte', 'Il se passe que la Boîte parle surtout d\'une seule personne.', { prioritaire: true }),
    b11: depot('b11', '2027-03-02', 'noe', 'demande', 'pas_juste', 'voix', 'C\'est pas juste : Inès lit jusqu\'à 21 h 30 et pas moi.', { concerne: [], avec: 'ines' }),
    b12: depot('b12', '2027-03-10', 'thomas', 'demande', 'autre', 'texte', 'J\'aimerais qu\'on dîne à 19 h 15 les jours de piscine.'),
    b13: depot('b13', '2027-03-17', 'ines', 'probleme', null, 'texte', 'Il se passe que quelqu\'un chante pendant mes devoirs.', { concerne: ['noe'], aParleAvant: true }),
    b14: depot('b14', '2027-03-23', 'noe', 'demande', 'idee', 'dessin', 'J\'aimerais qu\'on aille chercher des fossiles.', { dessin: 'fossile' }),
    b15: depot('b15', '2027-03-25', 'ines', 'demande', 'idee', 'texte', 'J\'aimerais qu\'on fasse la voie verte à vélo.'),
    b16: depot('b16', '2027-04-07', 'ines', 'demande', 'accord', 'texte', 'J\'aimerais aller seule à la boulangerie le dimanche.'),
    b17: depot('b17', '2027-05-12', 'ines', 'demande', 'idee', 'texte', 'J\'aimerais un tome 2 du Grand Livre, illustré par chacun.'),
    b18: depot('b18', '2027-05-18', 'ines', 'probleme', null, 'texte', 'Il se passe que je n\'ai pas de place pour mes affaires de danse.'),
    b19: depot('b19', '2027-06-02', 'noe', 'probleme', null, 'voix', 'Il se passe que je fais mes devoirs tout seul dans la chambre et que je pense à autre chose.'),
    b20: depot('b20', '2027-06-16', 'noe', 'merci', null, 'voix', 'Merci d\'être restée à côté de moi pour la poésie. Tu ne l\'as pas dite à ma place.', { pour: 'ines' }),
    b21: depot('b21', '2027-06-24', 'samia', 'demande', 'autre', 'texte', 'J\'aimerais que chacun prépare sa fierté de la saison.')
  };
  /* `genreDePapier` évite la collision avec la clé `type` de l'événement. */
  function deposer(id) {
    var src = D.DEPOTS[id], ev = {}, k;
    for (k in src) ev[k] = src[k];
    ev.type = 'boite_deposer'; ev.papier = src.genreDePapier; delete ev.genreDePapier;
    return ev;
  }
  D.deposer = deposer;

  /* Les règles communes (9.5) */
  D.REGLES_CHRONIQUE = {
    r1: { id: 'r1', texte: 'Ce qui est sur la planche-chantier reste sept jours et personne n\'y touche ; ce qui est par terre à 19 h retourne à sa place, par celui à qui c\'est.', rappel: 'On montre la planche du doigt.', signe: 'aucun Lego sous un pied, aucune construction cassée' },
    r2: { id: 'r2', texte: 'Le film du samedi se choisit à tour de rôle, dans l\'ordre de la Roue ; celui dont c\'est le tour propose trois films, les autres en écartent un.', rappel: 'On montre la Roue.', signe: 'le film est choisi en moins de dix minutes' },
    r3: { id: 'r3', texte: 'On ne s\'appelle pas d\'une pièce à l\'autre : on va voir la personne.', rappel: 'On répond : « Viens me le dire. »', signe: 'plus personne ne crie un prénom à travers l\'appartement' },
    r4: { id: 'r4', texte: 'Avant de mettre à la Boîte un sujet qui touche quelqu\'un, on lui en parle une fois.', rappel: '« Tu lui en as parlé ? »', signe: 'chaque sujet qui touche quelqu\'un porte la case « je lui en ai parlé »', effet: 'parler_dabord' },
    r5: { id: 'r5', texte: 'De 17 h à 18 h, la chambre est au calme pour les devoirs : on chante et on joue au salon.', rappel: 'On pose la main sur la porte.', signe: 'une heure de devoirs sans interruption' }
  };
  var R = D.REGLES_CHRONIQUE;
  function essayer(id, sujet) {
    var ev = { type: 'regle_essayer', sujet: sujet }, k;
    for (k in R[id]) ev[k] = R[id][k];
    return ev;
  }
  function pouces(t, s, i, n) { return { thomas: t, samia: s, ines: i, noe: n }; }
  /* Un problème en cinq pas, résumé : faits, besoins, idées, pouces, issue. */
  function probleme(sujet, fait, besoins, idees, retenue, p, issue, opposition) {
    var evs = [{ type: 'fait_noter', sujet: sujet, texte: fait }, { type: 'pas_avancer' }];
    besoins.forEach(function (b) { evs.push({ type: 'besoin_noter', membre: b[0], texte: b[1] }); });
    evs.push({ type: 'pas_avancer' });
    idees.forEach(function (i) { evs.push({ type: 'idee_noter', de: i[0], texte: i[1] }); });
    evs.push({ type: 'pas_avancer' });
    if (opposition) evs.push(opposition);
    evs.push({ type: 'pouces_lever', idee: retenue, pouces: p });
    evs.push({ type: 'pas_avancer' });
    return evs.concat(issue);
  }
  D.probleme = probleme;

  var ACCORDS = {
    a1: { type: 'accord_conclure', id: 'a1', sujet: 'b5', enfants: ['ines'], droit: 'lire au lit jusqu\'à 21 h 30 le vendredi et le samedi', responsabilite: 'j\'éteins seule', signe: 'à 21 h 30, la lumière est éteinte sans qu\'on me le dise', clause: 'Sinon, suspendu jusqu\'au conseil.', ecrans: false },
    a2: { type: 'accord_conclure', id: 'a2', sujet: 'b7b', enfants: ['ines', 'noe'], droit: 'écrans du week-end : 2 × 45 min, minuteur lancé par l\'enfant', responsabilite: 'j\'éteins moi-même dans la minute où il sonne', signe: 'le minuteur a sonné, l\'écran est noir', clause: 'Dépassement rendu minute pour minute. Deux dépassements dans la semaine : révision, cadre du Socle jusqu\'au conseil.', ecrans: true },
    a3: { type: 'accord_conclure', id: 'a3', sujet: 'b16', enfants: ['ines'], droit: 'aller seule à la boulangerie le dimanche', responsabilite: 'trajet convenu, retour en 15 min', signe: 'je suis rentrée avant que le minuteur sonne', clause: 'Sinon, suspendu jusqu\'au conseil.', ecrans: false }
  };
  D.ACCORDS_CHRONIQUE = ACCORDS;
  var ARTICLES = {
    g1: { type: 'article_des_ages_ecrire', id: 'g1', texte: 'Les soirs d\'école, Inès éteint à 21 h, Noé à 20 h 30.', raison: 'Le besoin de sommeil change avec l\'âge.', ageDuCadet: 9, echeance: 'à 9 ans', couvre: 'k2' },
    g2: { type: 'article_des_ages_ecrire', id: 'g2', texte: 'Inès lit jusqu\'à 21 h 30 le vendredi et le samedi ; Noé non.', raison: 'C\'est un accord : elle l\'a demandé et le tient en éteignant seule.', ageDuCadet: 8, echeance: 'Noé pourra demander le sien à 8 ans, jusqu\'à 21 h', couvre: 'a1' },
    g3: { type: 'article_des_ages_ecrire', id: 'g3', texte: 'Inès va seule à la boulangerie ; Noé non.', raison: 'Traverser seul deux rues demande dix ans : c\'est l\'âge fixé par les adultes.', ageDuCadet: 10, echeance: 'à 10 ans', couvre: 'a3' }
  };
  D.ARTICLES_CHRONIQUE = ARTICLES;

  function merci(de, pour, texte) { return { de: de, pour: pour, texte: texte }; }
  function dimancheDe(semaine) {
    var t = Date.UTC(2027, 0, 3) + semaine * 7 * 86400000;
    return new Date(t).toISOString().slice(0, 10);
  }

  /* ------------------------------------------------------------------ */
  /* 7.3 Les fiches de semaine                                            */
  /* ------------------------------------------------------------------ */
  var C = {};
  C.S2 = {
    semaine: 2, genre: 'conseil', conseil: 2, format: 'ordinaire', copilote: 'thomas', dureeMin: 22, sansDefi: true,
    encoches: { t1: 6, s1: 3, i1: 5, n1: 3 }, defi: 4, depots: [],
    merci: merci('noe', 'thomas', 'Merci d\'avoir tenu la planche pendant que je vissais.'),
    sujets: probleme('b3', 'Le choix du film du samedi dure plus longtemps que le film.',
      [['noe', 'Ce qui compte pour moi, c\'est de choisir aussi, des fois.'], ['ines', 'Ce qui compte pour moi, c\'est qu\'on commence le film avant 20 h 30.']],
      [['noe', 'Un film tous les soirs, comme ça chacun choisit'], ['ines', 'Chacun son tour, dans l\'ordre de la Roue'], ['thomas', 'Celui dont c\'est le tour propose trois films, les autres en écartent un'], ['samia', 'Tirer le film au chapeau']],
      2, pouces('leve', 'leve', 'leve', 'plat'), [essayer('r2', 'b3')],
      { type: 'socle_opposer', idee: 1, socle: 'k6', motif: 'Les écrans sont au week-end. Lequel des deux jours, on peut en parler.', par: 'samia' }),
    defiSuivant: 'd02', tempsDoux: 'Uno'
  };
  C.S3 = {
    semaine: 3, genre: 'conseil', conseil: 3, format: 'ordinaire',
    encoches: { t1: 4, s1: 2, i1: 6, n1: 2 }, defi: 2, depots: ['b5', 'b6'],
    merci: merci('samia', 'ines', 'Merci d\'avoir lu à voix haute pour Noé qui avait le rhume.'),
    sorties: [{ engagement: 't1', sortie: 'garder' }, { engagement: 's1', sortie: 'garder' }, { engagement: 'n1', sortie: 'garder' }],
    sujets: [
      { type: 'regle_revoir', regle: 'r1', issue: 'adoptee', texte: 'Ce qui est sur la planche-chantier reste sept jours et personne n\'y touche ; ce qui est par terre à 19 h retourne à sa place, par celui à qui c\'est, câbles de Papa compris.' },
      ACCORDS.a1,
      { type: 'question_socle_inscrire', id: 'q1', sujet: 'b6', socle: 'k2' }
    ],
    defiSuivant: 'd03', tempsDoux: 'cache-cache dans le noir'
  };
  C.S4 = {
    semaine: 4, genre: 'conseil', conseil: 4, format: 'ordinaire', fantaisie: 'f01',
    encoches: { t1: 5, s1: 3, i1: 4, n1: 3 }, defi: 4, depots: ['b7a'],
    merci: merci('noe', 'ines', 'Merci de m\'avoir appris le nœud des lacets sans le faire à ma place.'),
    sujets: [
      { type: 'regle_revoir', regle: 'r2', issue: 'adoptee' },
      { type: 'question_socle_repondre', question: 'q1', par: 'samia', reponse: 'À sept ans on a besoin de plus de sommeil qu\'à dix. Tu éteindras à 21 h à neuf ans. L\'heure où tu te prépares, c\'est toi qui la proposes.' },
      ARTICLES.g1
    ].concat(probleme('b7a', 'On s\'appelle d\'un bout à l\'autre de l\'appartement, et personne ne vient.',
      [['noe', 'Ce qui compte pour moi, c\'est de pas arrêter mon jeu pour rien.'], ['ines', 'Ce qui compte pour moi, c\'est qu\'on ne crie pas mon prénom.'], ['samia', 'Ce qui compte pour moi, c\'est de ne pas répéter trois fois.']],
      [['noe', 'Une cloche dans le couloir'], ['samia', 'On va voir la personne'], ['thomas', 'Un message sur l\'ardoise de l\'entrée']],
      2, pouces('plat', 'leve', 'leve', 'leve'), [essayer('r3', 'b7a')])),
    defiSuivant: 'd05', tempsDoux: 'Dobble',
    apres: [{ type: 'etape_passer', etape: 'regime' }]
  };
  C.S5 = {
    semaine: 5, genre: 'conseil', conseil: 5, format: 'ordinaire',
    encoches: { t1: 6, s1: 2, i1: 4, n1: 4 }, defi: 6, depots: ['b7b', 'b7c'],
    merci: merci('ines', 'thomas', 'Merci d\'avoir lu deux chapitres de suite jeudi, même fatigué.'),
    acquis: [{ engagement: 'n1', titre: 'Le manteau de Noé' }],
    sujets: [
      ACCORDS.a2,
      { type: 'temps_doux_remplacer', entre: 'Lego à quatre', sort: 'mikado' },
      { type: 'decision_noter', sujet: 'b7c', texte: '« Lego à quatre » entre dans les temps doux ; le mikado en sort.' }
    ],
    operations: [formuler('n2'), formuler('t2')],
    defiSuivant: 'd07', tempsDoux: 'mime des animaux'
  };
  C.S6 = {
    semaine: 6, genre: 'conseil', conseil: 6, format: 'ordinaire',
    encoches: { t1: 3, t2: 2, s1: 3, i1: 3, n2: 3 }, defi: 3, depots: ['b7d'],
    merci: merci('thomas', 'noe', 'Merci d\'avoir mis la table mardi sans qu\'on t\'appelle.'),
    sorties: [{ engagement: 'i1', sortie: 'reduire', seuil: 4 }],
    acquis: [{ engagement: 's1', titre: 'Le thé de Samia' }],
    sujets: [
      { type: 'regle_revoir', regle: 'r3', issue: 'adoptee' },
      { type: 'decision_noter', sujet: 'b7d', texte: 'Le conseil reste à 18 h : à 17 h 30, Inès n\'est pas rentrée de la danse.' }
    ],
    operations: [formuler('s2')],
    defiSuivant: 'd06', tempsDoux: 'Lego à quatre'
  };
  C.S7 = {
    semaine: 7, genre: 'conseil', conseil: 7, format: 'ordinaire', quitte: 'noe',
    encoches: { t1: 2, t2: 2, i1: 3, n2: 2 }, defi: 4, depots: ['b7', 'b8', 'b9'],
    merci: merci('thomas', 'samia', 'Merci d\'avoir pris le dentiste pour tout le monde.'),
    verdicts: { s2: 'a_moitie' },
    sorties: [{ engagement: 't1', sortie: 'reduire', seuil: 5 }],
    defiSuivant: 'd02', tempsDoux: null
  };
  C.S8 = {
    semaine: 8, genre: 'conseil', conseil: 8, format: 'ordinaire',
    encoches: { t1: 1, t2: 2, i1: 4, n2: 3 }, defi: 3, depots: ['b10'],
    merci: merci('noe', 'thomas', 'Merci de m\'avoir attendu pour finir la fusée.'),
    verdicts: { s2: 'tenu' },
    sorties: [{ engagement: 't1', sortie: 'allie', allie: { membre: 'noe', forme: 'il tend le panier, sans un mot' } }],
    sujets: [
      { type: 'boite_retirer', id: 'b7', par: 'ines' }, { type: 'boite_retirer', id: 'b8', par: 'ines' }, { type: 'boite_retirer', id: 'b9', par: 'ines' }
    ].concat(probleme('b10', 'La Boîte parle surtout d\'une seule personne.',
      [['noe', 'Ce qui compte pour moi, c\'est qu\'on me le dise à moi d\'abord.'], ['ines', 'Ce qui compte pour moi, c\'est de pouvoir dire ce qui me gêne.']],
      [['noe', 'On me le dit à moi d\'abord, une fois'], ['ines', 'Un sujet par personne et par semaine'], ['thomas', 'Les sujets se déposent à deux']],
      1, pouces('leve', 'leve', 'plat', 'leve'), [essayer('r4', 'b10')])),
    operations: [{ type: 'engagement_reformuler', engagement: 't1', id: 't1b', quand: E.t1b.quand, alors: E.t1b.alors, critere: E.t1b.critere }],
    defiSuivant: 'd08', tempsDoux: 'Uno'
  };
  C.S9 = {
    semaine: 9, genre: 'conseil', conseil: 9, format: 'ordinaire', fantaisie: 'f06',
    encoches: { t1b: 5, t2: 3, i1: 3, n2: 2 }, defi: 3, depots: ['b11'],
    merci: merci('ines', 'samia', 'Merci de m\'avoir montré la carte de l\'Inventaire.'),
    verdicts: { s2: 'a_moitie' },
    confirmations: [{ engagement: 'n1', reponse: 'oui' }],
    sujets: [
      { type: 'pesee_conclure', sujet: 'b11', issue: 'expliquer', texte: 'La lecture d\'Inès est un accord : la différence a sa raison, écrite à l\'article des âges.' },
      ARTICLES.g2
    ],
    operations: [formuler('i2'), formuler('n3')],
    defiSuivant: 'd09', tempsDoux: 'billes dans le couloir'
  };
  C.S10 = {
    semaine: 10, genre: 'conseil', conseil: 10, format: 'ordinaire',
    encoches: { t1b: 4, t2: 2, i1: 5, n2: 4, n3: 2 }, defi: 3, depots: ['b12'],
    merci: merci('samia', 'noe', 'Merci de tendre le panier à Papa chaque soir, sans rien dire.'),
    verdicts: { s2: 'tenu', i2: 'pas_tenu' },
    confirmations: [{ engagement: 's1', reponse: 'oui' }],
    sorties: [{ engagement: 'i2', sortie: 'reduire', alors: 'je compte jusqu\'à dix et je ne dis rien, sauf danger, une fois par jour' }],
    acquis: [{ engagement: 'i1', titre: 'La table d\'Inès' }],
    sujets: [
      { type: 'regle_revoir', regle: 'r4', issue: 'adoptee' },
      { type: 'decision_noter', sujet: 'b12', texte: 'Les jours de piscine, on dîne à 19 h 15.' }
    ],
    defiSuivant: 'd10', tempsDoux: 'blind test de Papa'
  };
  C.S11 = {
    semaine: 11, genre: 'conseil', conseil: 11, format: 'ordinaire',
    encoches: { t1b: 6, t2: 2, n2: 2, n3: 3 }, defi: 4, depots: ['b13'],
    merci: merci('noe', 'ines', 'Merci d\'être venue me parler avant de mettre un sujet à la Boîte.'),
    verdicts: { s2: 'tenu', i2: 'a_moitie' },
    sujets: probleme('b13', 'Pendant les devoirs d\'Inès, quelqu\'un chante dans la chambre.',
      [['noe', 'Ce qui compte pour moi, c\'est de pouvoir chanter quelque part.'], ['ines', 'Ce qui compte pour moi, c\'est une heure de calme.']],
      [['noe', 'Je chante au salon'], ['ines', 'Un casque pour moi'], ['samia', 'Une heure de calme dans la chambre, de 17 h à 18 h']],
      3, pouces('leve', 'leve', 'leve', 'plat'), [essayer('r5', 'b13')]),
    defiSuivant: 'd01', tempsDoux: 'Qui est-ce ?'
  };
  C.S12 = {
    semaine: 12, genre: 'conseil', conseil: 12, format: 'ordinaire',
    encoches: { t1b: 3, t2: 3, n2: 2, n3: 2 }, defi: 5, depots: ['b14', 'b15'],
    merci: merci('thomas', 'ines', 'Merci d\'avoir ri quand la sauce a brûlé.'),
    verdicts: { s2: 'a_moitie', i2: 'tenu' },
    sujets: [
      { type: 'decision_noter', sujet: 'b14', texte: 'Chercher des fossiles : idée renvoyée au Grand Conseil, pour le projet de saison.' },
      { type: 'decision_noter', sujet: 'b15', texte: 'La voie verte à vélo : idée renvoyée au Grand Conseil, pour le projet de saison.' }
    ],
    defiSuivant: 'd11', tempsDoux: 'bataille corse'
  };
  C.S13 = {
    semaine: 13, genre: 'conseil', conseil: 13, format: 'grand',
    encoches: { t1b: 4, t2: 2, n2: 2, n3: 3 }, defi: 10, depots: [],
    merci: merci('samia', 'thomas', 'Merci d\'avoir pris tous les rendez-vous médicaux ce trimestre.'),
    verdicts: { s2: 'a_moitie', i2: 'a_moitie' },
    sujets: [
      { type: 'charte_relire', adoptees: ['r5'], retirees: [] },
      { type: 'pas_avancer' },
      { type: 'inventaire_deplacer', carte: 'c06', vers: 'ines' }, { type: 'inventaire_deplacer', carte: 'c04', vers: 'ines' },
      { type: 'inventaire_deplacer', carte: 'c40', vers: 'noe' }, { type: 'inventaire_deplacer', carte: 'c05', vers: 'noe' },
      { type: 'inventaire_deplacer', carte: 'c31', vers: 'thomas' }, { type: 'inventaire_deplacer', carte: 'c36', vers: 'thomas' },
      { type: 'inventaire_relever' },
      { type: 'pas_avancer' },
      { type: 'fierte_dire', membre: 'thomas', texte: 'Avoir dit « pas tenu » deux fois sans m\'excuser.' },
      { type: 'fierte_dire', membre: 'samia', texte: 'Mon thé.' },
      { type: 'fierte_dire', membre: 'ines', texte: 'Ne pas avoir tout dit.' },
      { type: 'fierte_dire', membre: 'noe', texte: 'Mon manteau, et d\'avoir présidé.' },
      { type: 'pas_avancer' },
      { type: 'projet_choisir', texte: 'un week-end à chercher des fossiles' },
      { type: 'decision_noter', texte: 'À partir du prochain conseil, la tablette reste retournée : le Scribe dictera à la fin.' }
    ],
    defiSuivant: 'd12', tempsDoux: 'Lego à quatre'
  };
  C.S14 = {
    semaine: 14, genre: 'conseil', conseil: 14, format: 'ordinaire', fantaisie: 'f02',
    encoches: { n2: 4, n3: 2 }, defi: 4, depots: ['b16'],
    merci: merci('ines', 'noe', 'Merci pour ta présidence : tu as coupé Papa pile à l\'heure.'),
    verdicts: { t1b: 'a_moitie', t2: 'tenu', s2: 'a_moitie', i2: 'tenu', n2: 'tenu', n3: 'a_moitie' },
    confirmations: [{ engagement: 'i1', reponse: 'oui' }],
    acquis: [{ engagement: 'n2', titre: 'Les couverts de Noé' }],
    decisions: ['Inès ira seule à la boulangerie le dimanche : trajet convenu, retour en quinze minutes.'],
    sujets: [ACCORDS.a3, ARTICLES.g3],
    defiSuivant: null, tempsDoux: 'cache-cache dans le noir'
  };
  C.S15 = { semaine: 15, genre: 'vacances', vacances: { jusquAu: '2027-05-02' } };
  C.S16 = { semaine: 16, genre: 'vacances', vacances: { jusquAu: '2027-05-02' } };
  C.S17 = {
    semaine: 17, genre: 'conseil', conseil: 15, format: 'ordinaire', reprise: true,
    encoches: {}, defi: null, depots: [],
    merci: merci('thomas', 'samia', 'Merci pour les vacances, organisées de bout en bout.'),
    decisions: ['Reprise après les vacances : chacun a dit ses nouvelles ; les engagements repartent à neuf.'],
    operations: [formuler('i4')],
    defiSuivant: 'd17', tempsDoux: 'Dobble'
  };
  C.S18 = { semaine: 18, genre: 'saute' };
  C.S19 = {
    semaine: 19, genre: 'conseil', conseil: 16, format: 'ordinaire',
    encoches: { n3: 3 }, defi: 7, depots: ['b17'],
    merci: merci('noe', 'samia', 'Merci de ne pas avoir refait mon lit.'),
    verdicts: { t1b: 'tenu', t2: 'a_moitie', s2: 'pas_tenu', i2: 'a_moitie', i4: 'tenu', n3: 'tenu' },
    sorties: [{ engagement: 's2', sortie: 'allie', allie: { membre: 'ines', forme: 'elle dit : « Maman, c\'était fait. »' } }],
    decisions: ['Oui : un tome 2 du Grand Livre, illustré par chacun.'],
    sujets: [{ type: 'decision_noter', sujet: 'b17', texte: 'Oui : un tome 2 du Grand Livre, illustré par chacun.', silencieux: true }],
    defiSuivant: 'd09', tempsDoux: 'Uno'
  };
  C.S20 = {
    semaine: 20, genre: 'conseil', conseil: 17, format: 'ordinaire',
    encoches: { n3: 2 }, defi: 2, depots: ['b18'],
    merci: merci('samia', 'ines', 'Merci d\'avoir attendu que Noé trouve tout seul.'),
    verdicts: { t1b: 'a_moitie', t2: 'a_moitie', s2: 'a_moitie', i2: 'tenu', i4: 'a_moitie', n3: 'a_moitie' },
    decisions: ['Un crochet dans l\'entrée pour les affaires de danse, posé par Thomas et Inès samedi.'],
    sujets: [{ type: 'decision_noter', sujet: 'b18', texte: 'Un crochet dans l\'entrée pour les affaires de danse, posé par Thomas et Inès samedi.', silencieux: true }],
    defiSuivant: 'd13', tempsDoux: 'mime des animaux'
  };
  C.S21 = { semaine: 21, genre: 'saute' };
  C.S22 = {
    semaine: 22, genre: 'conseil', conseil: 18, format: 'ordinaire', fantaisie: 'f11',
    encoches: { n3: 2 }, defi: 3, depots: ['b19'],
    merci: merci('ines', 'thomas', 'Merci d\'avoir posé le crochet avec moi samedi.'),
    verdicts: { t1b: 'a_moitie', t2: 'a_moitie', s2: 'a_moitie', i2: 'a_moitie', i4: 'tenu', n3: 'a_moitie' },
    confirmations: [{ engagement: 'n2', reponse: 'oui' }],
    decisions: ['L\'idée de Noé est retenue : ses devoirs se font à la table de la cuisine pendant que quelqu\'un cuisine. Il en fait son engagement.'],
    sujets: [formuler('n4', { sujet: 'b19' })],
    defiSuivant: 'd15', tempsDoux: 'billes dans le couloir'
  };
  C.S23 = {
    semaine: 23, genre: 'conseil', conseil: 19, format: 'minimal',
    encoches: { n3: 2, n4: 3 }, defi: 4, depots: [],
    merci: merci('thomas', 'noe', 'Merci d\'avoir fait le thé de Maman quand elle était malade.'),
    verdicts: { t1b: 'pas_tenu', t2: 'a_moitie', s2: 'a_moitie', i2: 'a_moitie', i4: 'a_moitie', n3: 'a_moitie', n4: 'tenu' },
    sorties: [{ engagement: 't1b', sortie: 'reduire', seuil: 4 }],
    defiSuivant: 'd02', tempsDoux: null
  };
  C.S24 = {
    semaine: 24, genre: 'conseil', conseil: 20, format: 'ordinaire',
    encoches: { n3: 2, n4: 3 }, defi: 2, depots: [],
    merci: { boite: 'b20' },
    verdicts: { t1b: 'a_moitie', t2: 'a_moitie', s2: 'a_moitie', i2: 'a_moitie', i4: 'tenu', n3: 'a_moitie', n4: 'tenu' },
    defiSuivant: 'd18', tempsDoux: 'dessin à quatre mains'
  };
  C.S25 = {
    semaine: 25, genre: 'conseil', conseil: 21, format: 'ordinaire',
    encoches: { n3: 2, n4: 2 }, defi: 3, depots: ['b21'],
    merci: merci('samia', 'thomas', 'Merci pour les menus affichés dimanche.'),
    verdicts: { t1b: 'a_moitie', t2: 'a_moitie', s2: 'a_moitie', i2: 'a_moitie', i4: 'a_moitie', n3: 'a_moitie', n4: 'a_moitie' },
    decisions: ['Chacun apporte sa fierté de la saison au Grand Conseil du 4 juillet.'],
    sujets: [{ type: 'decision_noter', sujet: 'b21', texte: 'Chacun apporte sa fierté de la saison au Grand Conseil du 4 juillet.', silencieux: true }],
    defiSuivant: 'd05', tempsDoux: 'Qui est-ce ?'
  };
  C.S26 = {
    semaine: 26, genre: 'conseil', conseil: 22, format: 'grand',
    encoches: { n3: 2, n4: 3 }, defi: 6, depots: [],
    merci: merci('ines', 'samia', 'Merci d\'avoir mis trois sur quatre : maintenant je fais pareil.'),
    verdicts: { t1b: 'a_moitie', t2: 'a_moitie', s2: 'a_moitie', i2: 'a_moitie', i4: 'a_moitie', n3: 'a_moitie', n4: 'tenu' },
    sujets: [
      { type: 'charte_relire', adoptees: [], retirees: [] },
      { type: 'pas_avancer' },
      { type: 'inventaire_deplacer', carte: 'c01', vers: 'thomas' },
      { type: 'inventaire_relever' },
      { type: 'pas_avancer' },
      { type: 'fierte_dire', membre: 'thomas', texte: 'Les menus affichés.' },
      { type: 'fierte_dire', membre: 'samia', texte: 'Ne plus refaire les lits.' },
      { type: 'fierte_dire', membre: 'ines', texte: 'Quatre sur cinq, et ça me va.' },
      { type: 'fierte_dire', membre: 'noe', texte: 'Mes devoirs dans la cuisine.' },
      { type: 'pas_avancer' },
      { type: 'projet_choisir', texte: 'la voie verte à vélo' }
    ],
    defiSuivant: 'd16', tempsDoux: 'blind test de Papa'
  };
  var n;
  function cahier(s, num) { C['S' + s] = { semaine: s, genre: 'cahier', conseil: num }; }
  function vacances(s, jusquAu) { C['S' + s] = { semaine: s, genre: 'vacances', vacances: { jusquAu: jusquAu } }; }
  cahier(27, 23); cahier(28, 24);
  for (n = 29; n <= 32; n++) vacances(n, '2027-08-22');
  cahier(33, 25); cahier(34, 26); cahier(35, 27);
  C.S36 = { semaine: 36, genre: 'saute' };
  cahier(37, 28); cahier(38, 29);
  C.S39 = {
    semaine: 39, genre: 'conseil', conseil: 30, format: 'grand',
    encoches: {}, defi: null, depots: [], merci: null,
    sujets: [
      { type: 'charte_relire', adoptees: [], retirees: [] },
      { type: 'pas_avancer' },
      { type: 'inventaire_deplacer', carte: 'c08', vers: 'noe' },
      { type: 'inventaire_relever' },
      { type: 'pas_avancer' },
      { type: 'fierte_dire', membre: 'thomas', texte: 'Le cahier est plein, et je n\'y suis pour rien.' },
      { type: 'fierte_dire', membre: 'samia', texte: 'Trois dimanches sans rien préparer.' },
      { type: 'fierte_dire', membre: 'ines', texte: 'Avoir présidé sans regarder la tablette.' },
      { type: 'fierte_dire', membre: 'noe', texte: 'Vider le lave-vaisselle tout seul.' },
      { type: 'pas_avancer' },
      { type: 'projet_choisir', texte: 'un herbier d\'automne' },
      { type: 'decision_noter', texte: 'À partir du 10 octobre, l\'application passe en Mémoire : on la rouvrira aux Grands Conseils.' }
    ],
    defiSuivant: null, tempsDoux: 'Dobble'
  };
  for (n = 40; n <= 51; n++) C['S' + n] = { semaine: n, genre: 'hors_ecran' };
  C.S52 = {
    semaine: 52, genre: 'conseil', conseil: 31, format: 'grand',
    encoches: {}, defi: null, depots: [], merci: null,
    sujets: [
      { type: 'charte_relire', adoptees: [], retirees: [] },
      { type: 'pas_avancer' },
      { type: 'inventaire_deplacer', carte: 'c15', vers: 'ines' },
      { type: 'inventaire_relever' },
      { type: 'pas_avancer' },
      { type: 'fierte_dire', membre: 'thomas', texte: 'Un an de dimanches, et un panier dans l\'entrée.' },
      { type: 'fierte_dire', membre: 'samia', texte: 'Douze cartes à mon nom, plus dix-neuf.' },
      { type: 'fierte_dire', membre: 'ines', texte: 'Le tome 2, que j\'ai illustré.' },
      { type: 'fierte_dire', membre: 'noe', texte: 'Le gong.' },
      { type: 'pas_avancer' },
      { type: 'projet_choisir', texte: 'relire le Grand Livre imprimé' }
    ],
    defiSuivant: null, tempsDoux: 'bataille corse'
  };
  Object.keys(C).forEach(function (k) { C[k].id = k; C[k].date = dimancheDe(C[k].semaine); });
  D.CHRONIQUE = C;

  /* ------------------------------------------------------------------ */
  /* 7.2 Le scénario du mode Récit : 35 pas                               */
  /* ------------------------------------------------------------------ */
  function enc(membre, engagement, marque, date) {
    var ev = { type: 'encoche_marquer', membre: membre, engagement: engagement, marque: marque };
    if (date) ev.date = date;
    return ev;
  }
  var JOUR = { type: 'jour_passer' };
  var AVANCER = { type: 'conseil_avancer' };
  var PAS = { type: 'pas_avancer' };
  function tic(s) { return { type: 'tic', secondes: s }; }
  function resumer(a, b) {
    var l = [];
    for (var i = a; i <= (b || a); i++) l.push({ type: 'semaine_resumer', fiche: 'S' + i });
    return l;
  }
  function signer4() { return ['thomas', 'samia', 'noe', 'ines'].map(function (m) { return { type: 'signer', membre: m }; }); }
  function socle(id) {
    var k = D.SOCLE_FAMILLE.filter(function (x) { return x.id === id; })[0];
    return { type: 'socle_signer', id: k.id, modele: k.modele, domaine: k.domaine, texte: k.texte, raison: k.raison, differencie: !!k.differencie, signataires: ['samia', 'thomas'] };
  }

  D.MERCIS_C1 = {
    samia: 'Merci d\'avoir débarrassé mercredi sans rien dire. Je t\'ai vu.',
    noe: 'Merci pour la question de lundi : j\'ai bien aimé raconter l\'escargot.',
    ines: 'Merci pour ta lampe de poche dans la cabane, c\'était une bonne idée. Et jeudi tu m\'as fait rire quand j\'étais énervée.',
    thomas: 'Merci d\'avoir proposé toi-même de reconstruire la fusée, vendredi.'
  };

  D.RECIT = [
    {
      date: '2026-12-17', heure: '18 h 40', ecran: 'table',
      legende: 'Avant. Inès a préparé le cartable de son frère ; Thomas met la table lui-même, c\'est plus rapide.',
      replique: '« De toute façon je suis nul. »',
      evenements: []
    },
    {
      date: '2027-01-02', heure: '21 h', ecran: 'charte',
      legende: 'Les parents écrivent le Socle en vingt minutes : six règles, chacune avec sa raison.',
      replique: '« Si je vois une seule étoile, on désinstalle. »',
      evenements: [{ type: 'aller_au', date: '2027-01-02' }].concat(['k1', 'k2', 'k3', 'k4', 'k6', 'k7'].map(socle))
    },
    {
      date: '2027-01-03', heure: '17 h 30', ecran: 'conseil',
      legende: 'Conseil fondateur. Noé baptise l\'assemblée « le Conseil des Quatre » ; l\'objet de parole sera l\'ammonite, le mot-signal « Camembert ! ».',
      replique: null,
      evenements: [JOUR, { type: 'conseil_ouvrir', format: 'fondateur' },
        { type: 'fondation_regler', nomDuConseil: 'Le Conseil des Quatre', objetDeParole: 'l\'ammonite', motSignal: 'Camembert',
          coins: { thomas: 'le bureau', samia: 'le balcon', ines: 'son lit', noe: 'le fauteuil du salon' }, creneau: { jour: 'dimanche', heure: '18:00' } },
        tic(180), AVANCER, tic(300), AVANCER]
    },
    {
      date: '2027-01-03', heure: '17 h 43', ecran: 'conseil',
      legende: 'L\'Inventaire : trente-six cartes triées selon qui fait quoi. Samia 19, Thomas 12, Inès 4, Noé 1.',
      replique: '« Celle-là n\'a jamais été à toi, ma grande. »',
      evenements: [tic(300), AVANCER, { type: 'inventaire_trier', cartes: D.INVENTAIRE_J0.cartes, ecartees: D.INVENTAIRE_J0.ecartees },
        { type: 'inventaire_deplacer', carte: 'c25', vers: 'noe' }]
    },
    {
      date: '2027-01-03', heure: '17 h 55', ecran: 'conseil',
      legende: 'La Roue donne les rôles : Thomas préside, Noé garde le temps, Inès est Scribe, Samia Hôte. Chacun formule un engagement.',
      replique: '« C\'est quand, exactement ? »',
      evenements: [tic(720), AVANCER, { type: 'roue_tirer', ordre: ['thomas', 'noe', 'ines', 'samia'] },
        tic(180), AVANCER, { type: 'temps_doux_lister', liste: D.TEMPS_DOUX_FAMILLE },
        tic(240), AVANCER, formuler('t1'), formuler('s1'), formuler('i1'), formuler('n1'),
        { type: 'plan_de_route_dessiner', membre: 'noe', pictos: ['patere', 'chaussures', 'doigt'] }]
    },
    {
      date: '2027-01-03', heure: '18 h 10, puis 19 h 30', ecran: 'table',
      legende: 'Défi : cinq dîners à quatre avec la question du jour. Les Guetteurs sont tirés, sous le rabat. Le dîner du soir compte déjà.',
      replique: null,
      evenements: [tic(480), AVANCER, { type: 'defi_choisir', id: 'd01' },
        { type: 'guetteurs_tirer', tirage: { ines: 'noe', noe: 'samia', samia: 'thomas', thomas: 'ines' } },
        tic(180), AVANCER].concat(signer4(), [tic(120), { type: 'conseil_clore' }, { type: 'question_lire' },
        { type: 'defi_avancer', par: 'samia' }, enc('thomas', 't1', 'fait'), enc('ines', 'i1', 'fait')])
    },
    {
      date: '2027-01-04', heure: '16 h 45', ecran: 'mapage', membre: 'noe',
      legende: 'Noé laisse tomber son manteau, croise son dessin, revient.',
      replique: '« J\'ai fait une encoche ! » — « Tu l\'as vu tout seul, ton dessin. »',
      evenements: [JOUR, enc('noe', 'n1', 'fait')]
    },
    {
      date: '2027-01-04', heure: '19 h 30', ecran: 'table',
      legende: 'Samia lit la question du jour : « Qu\'est-ce qui t\'a surpris aujourd\'hui ? » Elle a lancé une lessive au lieu du thé : elle touche « pas fait », sous les yeux d\'Inès.',
      replique: null,
      evenements: [{ type: 'question_lire' }, { type: 'defi_avancer', par: 'samia' }, enc('thomas', 't1', 'fait'), enc('ines', 'i1', 'fait'), enc('samia', 's1', 'pas_fait')]
    },
    {
      date: '2027-01-05', heure: '19 h 30', ecran: 'boite',
      legende: 'Le manteau finit sur une chaise ; Noé touche « pas fait ». Inès dépose un dessin.',
      replique: '« Il se passe que des Lego sont de mon côté de la chambre. »',
      evenements: [JOUR, enc('noe', 'n1', 'pas_fait'), deposer('b1'), enc('samia', 's1', 'fait'), enc('thomas', 't1', 'fait'), enc('ines', 'i1', 'fait')]
    },
    {
      date: '2027-01-06', heure: '19 h 30', ecran: 'table',
      legende: 'Point de trois minutes : pouce levé pour Thomas et Inès, à plat pour Samia et Noé. Inès file lire ; Thomas débarrasse sans un mot.',
      replique: null,
      evenements: [JOUR, { type: 'question_lire' }, { type: 'defi_avancer', par: 'samia' }, enc('thomas', 't1', 'fait')]
    },
    {
      date: '2027-01-07', heure: '19 h', ecran: 'mapage', membre: 'ines',
      legende: 'Inès découvre le trou dans sa ligne.',
      replique: '« Je peux la mettre maintenant ? » — « Une encoche, c\'est quand c\'est fait. Tu le diras dimanche. Le verdict, c\'est toi. »',
      refusAttendus: 1, billet: 'Une encoche, c\'est quand c\'est fait.',
      evenements: [JOUR, enc('ines', 'i1', 'fait', '2027-01-06'), enc('noe', 'n1', 'fait'), enc('samia', 's1', 'fait'), enc('thomas', 't1', 'pas_fait'), enc('ines', 'i1', 'fait')]
    },
    {
      date: '2027-01-08', heure: '17 h 30', ecran: 'table', voile: 'pause',
      legende: 'La fusée est cassée. Noé hurle : [[« CAMEMBERT ! »]] Cinq minutes chacun dans son coin, trois phrases, et Inès propose de reconstruire avec lui.',
      replique: null,
      evenements: [JOUR, enc('noe', 'n1', 'fait'), { type: 'pause_lancer', par: 'thomas', entre: ['ines', 'noe'] }, tic(300),
        { type: 'trois_phrases_dire', membre: 'noe' }, { type: 'trois_phrases_dire', membre: 'ines' },
        { type: 'reparation_proposer', par: 'ines', a: 'noe', reparation: 'p01', precision: 'dix minutes à reconstruire la fusée avec lui' },
        { type: 'reparation_accepter', par: 'noe' }, { type: 'pause_fermer' }, deposer('b2'),
        { type: 'question_lire' }, { type: 'defi_avancer', par: 'samia' }, enc('samia', 's1', 'fait'), enc('thomas', 't1', 'fait'), enc('ines', 'i1', 'fait')]
    },
    {
      date: '2027-01-09', heure: '19 h 30', ecran: 'table',
      legende: 'Cinquième dîner : le compteur affiche « Défi tenu », sans confettis.',
      replique: '« On gagne quoi ? » — « Demain, le jeu d\'après-conseil dure vingt minutes. » — « C\'est tout ? » — « C\'est tout. »',
      notification: true,
      evenements: [JOUR, deposer('b3'), { type: 'question_lire' }, { type: 'defi_avancer', par: 'samia' }, enc('thomas', 't1', 'fait'), enc('ines', 'i1', 'fait')]
    },
    {
      date: '2027-01-10', heure: '18 h 00', ecran: 'conseil',
      legende: 'Samia allume la bougie ; les téléphones vont au panier. Thomas lit son texte.',
      replique: '« Le conseil est ouvert. »',
      evenements: [JOUR, { type: 'conseil_ouvrir', format: 'ordinaire' }, { type: 'bougie_allumer' }, { type: 'telephones_au_panier' },
        { type: 'ordre_du_jour_fixer', sujets: [{ fusion: ['b1', 'b2'], titre: 'La chambre partagée' }] }]
    },
    {
      date: '2027-01-10', heure: '18 h 01', ecran: 'conseil',
      legende: 'Inès révèle qu\'elle guettait Noé. [[« Merci pour ta lampe de poche dans la cabane, c\'était une bonne idée. »]] Noé rosit.',
      replique: null,
      evenements: [tic(60), AVANCER,
        { type: 'merci_reveler', guetteur: 'samia', texte: D.MERCIS_C1.samia },
        { type: 'merci_reveler', guetteur: 'noe', texte: D.MERCIS_C1.noe },
        { type: 'merci_reveler', guetteur: 'ines', texte: D.MERCIS_C1.ines, dessin: 'lampe' },
        { type: 'merci_reveler', guetteur: 'thomas', texte: D.MERCIS_C1.thomas },
        { type: 'merci_garder', id: 'm3' }]
    },
    {
      date: '2027-01-10', heure: '18 h 05', ecran: 'conseil',
      legende: 'Thomas : [[« Tenu. Jeudi, j\'ai mangé seul avec mon téléphone. »]] Inès : six, seuil sept. [[« À moitié. » — « Merci de l\'avoir dit. »]] Elle choisit de déplacer.',
      replique: null,
      evenements: [tic(240), AVANCER,
        { type: 'verdict_prononcer', membre: 'thomas', engagement: 't1', verdict: 'tenu' },
        { type: 'verdict_prononcer', membre: 'samia', engagement: 's1', verdict: 'tenu' },
        { type: 'verdict_prononcer', membre: 'noe', engagement: 'n1', verdict: 'tenu' },
        { type: 'verdict_prononcer', membre: 'ines', engagement: 'i1', verdict: 'a_moitie' },
        { type: 'sortie_choisir', engagement: 'i1', sortie: 'deplacer', jours: ['dimanche', 'lundi', 'mardi', 'jeudi', 'vendredi', 'samedi'], seuil: 5 }]
    },
    {
      date: '2027-01-10', heure: '18 h 10', ecran: 'conseil',
      legende: 'Le Défi est tenu : cinq dîners sur cinq. Puis une minute de bougeotte autour de la table.',
      replique: null,
      evenements: [tic(300), AVANCER, { type: 'defi_constater' }]
    },
    {
      date: '2027-01-10', heure: '18 h 13', ecran: 'conseil',
      legende: '« La chambre partagée ». Noé : [[« Que mes constructions restent plusieurs jours. Sinon ça sert à rien de commencer. »]] Quatre idées ; la planche est retenue, à l\'essai.',
      replique: null,
      evenements: [tic(180), AVANCER].concat(probleme('b4',
        'Des Lego passent du côté d\'Inès, et des constructions pas finies sont défaites.',
        [['noe', 'Que mes constructions restent plusieurs jours. Sinon ça sert à rien de commencer.'], ['ines', 'Que mon côté reste comme je l\'ai laissé.']],
        [['noe', 'Une ligne de scotch au sol'], ['thomas', 'Une planche-chantier glissée sous le lit'], ['ines', 'Une étagère-musée'], ['samia', 'Jouer au salon']],
        2, pouces('leve', 'leve', 'plat', 'leve'), [essayer('r1', 'b4')]))
    },
    {
      date: '2027-01-10', heure: '18 h 21', ecran: 'conseil',
      legende: 'Le sujet de Thomas attendra : Noé a frappé le gong. Les trois autres gardent leur engagement. Défi tiré au chapeau : fabriquer la planche. Nouveaux Guetteurs.',
      replique: null,
      evenements: [tic(480), AVANCER,
        { type: 'engagement_garder', engagement: 't1' }, { type: 'engagement_garder', engagement: 's1' }, { type: 'engagement_garder', engagement: 'n1' },
        { type: 'defi_proposer', par: 'noe', id: 'd04', titre: 'Fabriquer la planche-chantier' }, { type: 'defi_proposer', par: 'ines', id: 'd02' },
        { type: 'defi_tirer', resultat: 'd04' },
        { type: 'guetteurs_tirer', tirage: { thomas: 'samia', samia: 'noe', noe: 'ines', ines: 'thomas' } }]
    },
    {
      date: '2027-01-10', heure: '18 h 24, levé à 18 h 26', ecran: 'livre',
      legende: 'Inès relit la page, quatre doigts signent. Samia choisit une bataille corse, vingt minutes.',
      replique: null,
      evenements: [tic(180), AVANCER].concat(signer4(), [{ type: 'temps_doux_choisir', jeu: 'bataille corse' }, tic(120), { type: 'conseil_clore' }])
    },
    {
      date: '2027-01-17', heure: '18 h 00', ecran: 'conseil',
      legende: 'Mois 1. Au deuxième conseil, Noé préside, Thomas pour copilote. Il répète trois fois « Le conseil est ouvert », « pour être sûr ».',
      replique: null,
      evenements: [{ type: 'semaine_vivre', fiche: 'S2' }, { type: 'conseil_ouvrir', format: 'ordinaire', copilote: 'thomas' }]
    },
    {
      date: '2027-01-24', heure: '18 h 30', ecran: 'charte',
      legende: 'Au troisième conseil, la planche devient la règle n° 1. Inès demande si les câbles de Papa sont aussi « par terre à 19 h » : la règle est réécrite pour tous.',
      replique: null,
      evenements: [{ type: 'conseil_resumer', fiche: 'S2' }].concat(resumer(3))
    },
    {
      date: '2027-02-07', heure: '18 h 30', ecran: 'livre', page: 'acquis:n1',
      legende: 'Noé enchaîne tenu, tenu, à moitié, tenu, tenu : quatre « tenu » au cinquième conseil. Personne ne lui parle de série rompue : il n\'y a pas de série.',
      replique: 'Sa page s\'intitule « Le manteau de Noé ».',
      evenements: resumer(4, 5)
    },
    {
      date: '2027-02-21', heure: '17 h', ecran: 'boite',
      legende: 'Mois 2. Inès préside ce soir et a préparé son conseil : trois sujets, le maximum. Aucun ne nomme Noé ; tous le visent.',
      replique: null,
      evenements: resumer(6).concat([{ type: 'semaine_vivre', fiche: 'S7' }])
    },
    {
      date: '2027-02-21', heure: '18 h 01', ecran: 'conseil',
      legende: 'À la lecture de l\'ordre du jour, Noé repousse sa chaise : [[« Votre conseil, c\'est le tribunal de Noé. »]] La règle s\'applique : conseil minimal, aucun sujet le concernant.',
      replique: null,
      evenements: [{ type: 'conseil_ouvrir', format: 'ordinaire' }, { type: 'bougie_allumer' }, { type: 'telephones_au_panier' }, tic(60), { type: 'table_quitter', membre: 'noe' }]
    },
    {
      date: '2027-02-28', heure: '18 h 30', ecran: 'charte',
      legende: 'Samia a déposé son sujet : « Il se passe que la Boîte parle surtout d\'une seule personne. » Règle à l\'essai : en parler une fois avant. Thomas dit « pas tenu » pour la deuxième fois : il reformule, et Noé devient son allié.',
      replique: null,
      evenements: [{ type: 'conseil_resumer', fiche: 'S7' }].concat(resumer(8))
    },
    {
      date: '2027-03-14', heure: '18 h 30', ecran: 'mapage', membre: 'ines',
      legende: 'Inès a formulé seule un second engagement : compter jusqu\'à dix avant de reprendre Noé. Une semaine après : [[« Pas tenu. C\'est trop dur. »]] Elle réduit : une fois par jour.',
      replique: null,
      evenements: resumer(9, 10)
    },
    {
      date: '2027-04-04', heure: '18 h 50', ecran: 'livre', page: 'conseil:13',
      legende: 'Mois 3, Grand Conseil. Six règles au Socle, cinq règles communes, deux accords, trois acquis. Nouvel Inventaire : Samia 14, Thomas 13, Inès 5, Noé 4.',
      replique: null,
      evenements: resumer(11, 13)
    },
    {
      date: '2027-04-11', heure: '18 h 00', ecran: 'conseil',
      legende: 'Mois 4. La tablette reste retournée pendant le conseil ; Noé préside sans texte ni copilote. Le Scribe dictera à la fin, deux minutes.',
      replique: null,
      evenements: [{ type: 'etape_passer', etape: 'retournee' },
        { type: 'reglage_changer', cle: 'gardeSesEncoches', membre: 'thomas', valeur: false },
        { type: 'reglage_changer', cle: 'gardeSesEncoches', membre: 'samia', valeur: false },
        { type: 'reglage_changer', cle: 'gardeSesEncoches', membre: 'ines', valeur: false },
        { type: 'semaine_vivre', fiche: 'S14' }, { type: 'conseil_ouvrir', format: 'ordinaire' }]
    },
    {
      date: '2027-06-06', heure: '18 h 30', ecran: 'mapage', membre: 'noe',
      legende: 'Mois 6. Noé a déposé : « Il se passe que je fais mes devoirs tout seul dans la chambre et que je pense à autre chose. » Son idée est retenue : les faire dans la cuisine pendant que quelqu\'un cuisine.',
      replique: null,
      evenements: [{ type: 'conseil_resumer', fiche: 'S14' }].concat(resumer(15, 22))
    },
    {
      date: '2027-06-15', heure: '18 h', ecran: 'table',
      legende: 'Inès trouve son frère en larmes devant une poésie. Elle s\'assoit, ne récite pas à sa place. Rien ne s\'affiche nulle part.',
      replique: '« Tu veux un coup de main ? »',
      evenements: resumer(23).concat([enc('noe', 'n3', 'fait'), JOUR, enc('noe', 'n3', 'fait'), enc('noe', 'n4', 'fait'), JOUR, enc('noe', 'n4', 'pas_fait')])
    },
    {
      date: '2027-06-20', heure: '18 h 30', ecran: 'livre', page: 'conseil:20',
      legende: 'Le dimanche, le merci vient de Noé.',
      replique: '« Merci d\'être restée à côté de moi pour la poésie. Tu ne l\'as pas dite à ma place. »',
      evenements: [JOUR, deposer('b20')].concat(resumer(24))
    },
    {
      date: '2027-07-04', heure: '18 h 50', ecran: 'livre', page: 'sommaire',
      legende: 'Bilan honnête : vingt-deux conseils tenus sur vingt-six dimanches, dont deux minimaux. Les devoirs de Noé restent irréguliers ; Thomas n\'a toujours pas d\'acquis.',
      replique: null,
      evenements: resumer(25, 26)
    },
    {
      date: '2027-07-11', heure: '18 h 30', ecran: 'table',
      legende: 'Mois 7. On n\'écrit plus à l\'écran : le conseil se tient dans un cahier, dont on photographie la page.',
      replique: null,
      evenements: [{ type: 'etape_passer', etape: 'cahier' }].concat(resumer(27))
    },
    {
      date: '2028-01-02', heure: '19 h', ecran: 'table',
      legende: 'Mois 12. Restent, hors écran : le dimanche 18 h, l\'ammonite, « Camembert », la boîte à chaussures.',
      replique: '« On a installé une application pour apprendre à s\'en passer. » — « C\'est bien la première. »',
      evenements: resumer(28, 39).concat([{ type: 'etape_passer', etape: 'memoire' }], resumer(40, 52), [{ type: 'livre_commander' }])
    }
  ];
  D.RECIT.forEach(function (p, i) { p.n = i + 1; });

  /* « Aller à… » de la régie (dossier 7.1) */
  D.SAUTS = [
    { nom: 'Avant', pas: 1 }, { nom: 'J0', pas: 3 }, { nom: 'Fin de J0', pas: 6 },
    { nom: 'Lundi', pas: 7 }, { nom: 'Mardi', pas: 9 }, { nom: 'Mercredi', pas: 10 }, { nom: 'Jeudi', pas: 11 },
    { nom: 'Vendredi', pas: 12 }, { nom: 'Samedi', pas: 13 }, { nom: 'Dimanche (conseil)', pas: 14 },
    { nom: 'Mois 1', pas: 23 }, { nom: 'Mois 3', pas: 28 }, { nom: 'Mois 6', pas: 33 }, { nom: 'Mois 7 (cahier)', pas: 34 }, { nom: 'Mois 12', pas: 35 }
  ];
  D.PAS_INITIAL = 6;
})(typeof window !== 'undefined' ? window : globalThis);
