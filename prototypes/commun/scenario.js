// Scénario commun aux quatre prototypes. LECTURE SEULE.
// Famille et événements fictifs. Script classique (pas de module ES) pour
// fonctionner aussi quand la page est ouverte directement depuis le disque.
//
// type   : routine | contribution | prosocial | rituel | regulation
//          (voir docs/concepts/Typologie des comportements.md)
// statut : fait | initiative (fait sans qu'on le demande) | partiel
//          | non_fait | refuse | a_decider (la famille doit trancher)
// moment : matin | midi | apres-midi | soir
// difficile : true pour les six moments que chaque option doit traiter
window.FQ_SCENARIO = {
  famille: [
    { id: "nina", prenom: "Nina", age: 8, role: "enfant",
      profil: "Aime dessiner et aider en cuisine. Compare beaucoup avec son frère." },
    { id: "malo", prenom: "Malo", age: 11, role: "enfant",
      profil: "Aime le foot et bricoler. Se méfie de ce qui fait « bébé »." },
    { id: "claire", prenom: "Claire", age: 41, role: "parent",
      profil: "Rentre tard deux soirs par semaine. Aime que les choses soient claires." },
    { id: "karim", prenom: "Karim", age: 43, role: "parent",
      profil: "Cuisine souvent. Oublie facilement ce qu'il a promis." }
  ],
  jours: [
    { nom: "Lundi", evenements: [
      { id: "lun-1", moment: "matin", membres: ["nina"], type: "routine", statut: "fait",
        titre: "Nina prépare son cartable", detail: "Seule, avant le petit déjeuner." },
      { id: "lun-2", moment: "apres-midi", membres: ["malo"], type: "routine", statut: "partiel",
        titre: "Malo commence ses devoirs", detail: "Les maths sont faites, pas la lecture." },
      { id: "lun-3", moment: "soir", membres: ["nina", "karim"], type: "contribution", statut: "fait",
        titre: "Nina et Karim mettent la table", detail: "Nina a choisi cette tâche." }
    ] },
    { nom: "Mardi", evenements: [
      { id: "mar-1", moment: "matin", membres: ["malo"], type: "routine", statut: "fait",
        titre: "Malo se lève et se prépare seul", detail: "Prêt cinq minutes en avance." },
      { id: "mar-2", moment: "soir", membres: ["karim"], type: "contribution", statut: "non_fait", difficile: true,
        titre: "Karim oublie de sortir les poubelles", detail: "Il s'y était engagé. Nina le remarque." },
      { id: "mar-3", moment: "soir", membres: ["claire"], type: "contribution", statut: "fait",
        titre: "Claire lance une lessive", detail: "En rentrant tard, sans que personne ne la voie faire." }
    ] },
    { nom: "Mercredi", evenements: [
      { id: "mer-1", moment: "matin", membres: ["malo"], type: "contribution", statut: "refuse", difficile: true,
        titre: "Malo refuse de vider le lave-vaisselle", detail: "« C'est toujours moi, et votre jeu, c'est pour les bébés. »" },
      { id: "mer-2", moment: "apres-midi", membres: ["nina"], type: "prosocial", statut: "initiative", difficile: true,
        titre: "Nina aide Malo à retrouver ses affaires de foot", detail: "Personne ne lui a demandé. Elle ne le dit à personne ; Malo le raconte au dîner." },
      { id: "mer-3", moment: "soir", membres: ["nina", "malo", "claire", "karim"], type: "rituel", statut: "fait",
        titre: "Soirée jeu de société", detail: "Malo choisit le jeu." }
    ] },
    { nom: "Jeudi", evenements: [
      { id: "jeu-1", moment: "apres-midi", membres: ["nina"], type: "routine", statut: "non_fait", difficile: true,
        titre: "Nina dit avoir rangé sa chambre", detail: "Tout est sous le lit. Claire s'en aperçoit le soir." },
      { id: "jeu-2", moment: "soir", membres: ["malo", "claire"], type: "contribution", statut: "initiative",
        titre: "Malo répare la poignée du placard", detail: "Il propose de le faire et demande à Claire de tenir la porte." }
    ] },
    { nom: "Vendredi", evenements: [
      { id: "ven-1", moment: "apres-midi", membres: ["nina", "malo"], type: "regulation", statut: "a_decider", difficile: true,
        titre: "Dispute pour la tablette", detail: "Chacun dit que c'était son tour. Malo crie, Nina pleure." },
      { id: "ven-2", moment: "soir", membres: ["malo"], type: "prosocial", statut: "initiative",
        titre: "Malo s'excuse et propose un tour de rôle", detail: "Une heure plus tard, de lui-même." },
      { id: "ven-3", moment: "soir", membres: ["karim", "nina"], type: "contribution", statut: "fait",
        titre: "Karim cuisine pour tout le monde", detail: "Nina épluche les carottes avec lui." }
    ] },
    { nom: "Samedi", evenements: [
      { id: "sam-1", moment: "matin", membres: ["nina", "malo", "claire", "karim"], type: "contribution", statut: "fait",
        titre: "Grand ménage à quatre", detail: "En musique, une heure." },
      { id: "sam-2", moment: "midi", membres: ["nina", "malo"], type: "regulation", statut: "a_decider", difficile: true,
        titre: "« C'est pas juste ! »", detail: "Malo a nettoyé la salle de bain, Nina a plié les torchons. Malo trouve que Nina en fait moins ; Nina répond qu'elle a 8 ans." },
      { id: "sam-3", moment: "soir", membres: ["malo", "claire"], type: "regulation", statut: "fait",
        titre: "Écrans éteints à l'heure prévue", detail: "Malo éteint sa console, Claire range son téléphone : la règle vaut pour les deux." }
    ] },
    { nom: "Dimanche", evenements: [
      { id: "dim-1", moment: "matin", membres: ["karim"], type: "contribution", statut: "fait",
        titre: "Karim sort enfin les poubelles", detail: "Et reconnaît son oubli de mardi." },
      { id: "dim-2", moment: "apres-midi", membres: ["nina", "malo", "claire", "karim"], type: "rituel", statut: "a_decider",
        titre: "Réunion de famille", detail: "On revient sur la semaine et on choisit ensemble la suivante." }
    ] }
  ]
};
