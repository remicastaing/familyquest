/* L'Équipage — les dialogues, dans la page (jamais de fenêtre du système).
   Chaque dialogue : titre, corps (HTML), et « valider », qui rend la liste des
   événements à émettre, ou une phrase si quelque chose manque.
   Les champs saisis vivent dans d.champs ; rien n'est écrit sans passer par le moteur. */
(function (racine) {
  'use strict';
  var FQ = racine.FQ, D = racine.FQ_DATA, V = racine.FQ_VUE;
  var esc = V.esc, picto = V.picto;
  var E = racine.FQ_ECRANS, H = E.outils;
  var DG = racine.FQ_DIALOGUES = {};

  var REGLE_D_OR = '<p class="regle-d-or">Un pouvoir ne sert jamais son seul porteur.</p>';
  var SIMULE = '<p class="simule">Simulé dans ce démonstrateur.</p>';

  function choixMarins(ctx, d, champ, sauf, seulementPresents, plusieurs) {
    var etat = ctx.etat, val = d.champs[champ];
    return '<div class="choix-portraits" role="group">' + etat.membres.filter(function (m) {
      return (sauf || []).indexOf(m.id) === -1 && (!seulementPresents || FQ.estPresent(etat, m.id));
    }).map(function (m) {
      var on = plusieurs ? (val || []).indexOf(m.id) >= 0 : val === m.id;
      return '<button type="button" class="portrait' + (on ? ' est-choisi' : '') + '" data-action="' + (plusieurs ? 'choix_multi' : 'choix') + '" data-arg="' + champ + '" data-arg2="' + m.id + '" aria-pressed="' + on + '">' +
        V.medaillon(m, 48, { acteur: on, absent: !FQ.estPresent(etat, m.id) }) + '<span class="portrait-nom">' + esc(m.prenom) + '</span></button>';
    }).join('') + '</div>';
  }
  function choixListe(d, champ, options) {
    return '<div class="choix-liste" role="group">' + options.map(function (o) {
      var on = d.champs[champ] === o[0];
      return '<button type="button" class="choix' + (on ? ' est-choisi' : '') + '" data-action="choix" data-arg="' + champ + '" data-arg2="' + esc(o[0]) + '" aria-pressed="' + on + '">' +
        '<span class="choix-marque">' + (on ? picto('coche', 16) : '') + '</span><span>' + o[1] + '</span></button>';
    }).join('') + '</div>';
  }
  function champTexte(d, champ, etiquette, max, exemples) {
    return '<label class="champ"><span class="etiq">' + esc(etiquette) + '</span><textarea data-champ="' + champ + '" rows="3" maxlength="' + (max || 140) + '">' + esc(d.champs[champ] || '') + '</textarea></label>' +
      (exemples ? '<p class="dictee"><button type="button" class="btn btn--petit" data-action="dictee" data-arg="' + champ + '" data-arg2="' + esc(exemples) + '">' + picto('souffle', 16) + '<span>Dicter</span></button>' +
        '<span class="simule">La dictée est simulée : elle écrit un exemple.</span></p>' : '');
  }
  function acteurOuPhrase(ctx) { return ctx.acteur ? null : 'Touche d\u2019abord ton portrait.'; }

  DG.pavillon = {
    titre: 'Hisser le pavillon gris', libelle: 'Hisser',
    corps: function () { return '<p class="dialogue-phrase">Pavillon gris : ton quart n\u2019est plus dû aujourd\u2019hui, et personne ne te le reprochera.</p><p class="note">Un par semaine. Ton poste, lui, reste dû.</p>'; },
    valider: function (d, ctx) { return acteurOuPhrase(ctx) || [{ type: 'hisser_pavillon', par: ctx.acteur.id }]; }
  };
  DG.initiative = {
    titre: 'J\u2019ai vu que… alors j\u2019ai…', libelle: 'Marquer l\u2019initiative',
    ouvrir: function (d) { d.champs.texte = d.champs.texte || 'J\u2019ai vu que '; },
    corps: function (d) { return champTexte(d, 'texte', 'Ce que tu as vu, ce que tu as fait', 140, 'initiatives') + '<p class="note">Une initiative par jour fait avancer le bateau de cinq milles. Personne ne te l\u2019a demandée : c\u2019est tout l\u2019intérêt.</p>'; },
    valider: function (d, ctx) { return acteurOuPhrase(ctx) || [{ type: 'declarer_manoeuvre', par: ctx.acteur.id, genre: 'initiative', texte: d.champs.texte }]; }
  };
  DG.initiative_tableau = {
    titre: 'La compter comme initiative ?', libelle: 'Oui, une initiative',
    corps: function (d) { return '<p class="dialogue-phrase">Ta manœuvre du jour est déjà faite. «\u00a0' + esc(D.manoeuvres[d.arg].nom) + '\u00a0» peut compter comme ton initiative du jour.</p>'; },
    valider: function (d, ctx) { return [{ type: 'declarer_manoeuvre', par: ctx.acteur.id, genre: 'initiative', manoeuvre: d.arg }]; }
  };
  DG.merci = {
    titre: 'Écrire un merci', libelle: 'Écrire le merci',
    corps: function (d, ctx) {
      var etat = ctx.etat, s = '';
      if (!ctx.acteur) { return '<p class="dialogue-phrase">Touche d\u2019abord ton portrait : un merci est signé.</p>'; }
      s += '<p class="etiq">À qui</p>' + choixMarins(ctx, d, 'a', [ctx.acteur.id], false, false);
      s += champTexte(d, 'texte', 'Pour quoi', 140, 'mercis');
      if ((etat.effacement === 4 || etat.effacement === 5) && etat.mode !== 'desarme') {
        var opts = [];
        for (var j = 0; j <= FQ.jourSemaine(etat.date); j++) { opts.push([FQ.plusJours(H.lundi(etat), j), H.maj(D.joursLongs[j])]); }
        s += '<p class="etiq">Quel jour</p><div class="choix-jours">' + choixListe(d, 'jour', opts) + '</div>';
      }
      return s + '<p class="note">Un merci réclamé ne s\u2019écrit pas. Le premier merci d\u2019une journée allume son fanal.</p>';
    },
    valider: function (d, ctx) {
      if (!ctx.acteur) { return 'Touche d\u2019abord ton portrait.'; }
      if (!d.champs.a) { return 'À qui dis-tu merci ?'; }
      return [{ type: 'ecrire_merci', de: ctx.acteur.id, a: d.champs.a, texte: d.champs.texte, jour: d.champs.jour || undefined }];
    }
  };
  DG.breche = {
    titre: 'Signaler une brèche', libelle: 'Signaler',
    corps: function (d, ctx) {
      return '<p class="etiq">Quelle règle</p>' + choixListe(d, 'regle', ctx.etat.reglement.map(function (r) { return [r.id, esc(r.texte)]; })) +
        '<p class="note">Aucun nom n\u2019est demandé. Une brèche se répare ; à trois brèches ouvertes, le bateau se met à la cape.</p>';
    },
    valider: function (d) { return d.champs.regle ? [{ type: 'signaler_breche', regle: d.champs.regle }] : 'Quelle règle a pris l\u2019eau ?'; }
  };
  DG.reparer = {
    titre: 'Réparer une brèche', libelle: 'Refermer la brèche',
    corps: function (d, ctx) {
      var etat = ctx.etat, b = etat.breches.filter(function (x) { return x.id === d.arg; })[0];
      if (!b) { return '<p class="dialogue-phrase">Cette brèche est déjà refermée.</p>'; }
      var r = FQ.regle(etat, b.regle) || D.regles[b.regle] || { texte: 'Une règle du bord', reparation: 'à convenir au carré' };
      var s = '<p class="dialogue-phrase">' + esc(r.texte) + '.</p><p><span class="etiq">Réparation prévue</span> ' + esc(r.reparation) + '.</p>';
      if (b.regle !== 'R6') {
        s += choixListe(d, 'levee', [['oui', 'Un parent avait levé la règle : je porte une proposition au carré']]);
        if (d.champs.levee === 'oui') { s += champTexte(d, 'proposition', 'La proposition', 200); }
      }
      s += choixListe(d, 'signer', [['oui', 'Signer' + (ctx.acteur ? ' — ' + esc(ctx.acteur.prenom) : '')]]);
      return s + '<p class="note">Signer est facultatif : la brèche se referme sans coupable.</p>';
    },
    valider: function (d, ctx) {
      if (d.champs.signer === 'oui' && !ctx.acteur) { return 'Pour signer, touche d\u2019abord ton portrait.'; }
      return [{ type: 'reparer_breche', breche: d.arg, reparation: d.champs.levee === 'oui' ? 'R6' : undefined,
        proposition: d.champs.levee === 'oui' ? d.champs.proposition : undefined, signeePar: d.champs.signer === 'oui' ? ctx.acteur.id : undefined }];
    }
  };
  DG.a_voir = {
    titre: 'À voir au carré', libelle: 'Inscrire',
    corps: function (d) { return champTexte(d, 'texte', 'Ce dont il faut parler dimanche', 200) + '<p class="note">Rien ne se tranche avant le carré. Jusque-là, la règle en vigueur tient.</p>'; },
    valider: function (d, ctx) { return acteurOuPhrase(ctx) || [{ type: 'marquer_a_voir', par: ctx.acteur.id, texte: d.champs.texte }]; }
  };
  DG.carte_blanche = {
    titre: 'Carte blanche', libelle: 'Annoncer',
    corps: function (d) { return champTexte(d, 'texte', 'L\u2019événement que le Bosco invente', 140) + '<p class="note">L\u2019équipage l\u2019approuve à main levée avant d\u2019écrire.</p>'; },
    valider: function (d) { return [{ type: 'declencher_meteo', texte: d.champs.texte }]; }
  };
  DG.tete_a_tete = {
    titre: 'Demander un tête-à-tête', libelle: 'Demander',
    corps: function (d, ctx) { return '<p class="dialogue-phrase">Trente minutes, seul avec le marin de ton choix. Un par traversée.</p>' + choixMarins(ctx, d, 'avec', [ctx.acteur.id], false, false); },
    valider: function (d, ctx) { return d.champs.avec ? [{ type: 'tete_a_tete', par: ctx.acteur.id, avec: d.champs.avec }] : 'Avec qui ?'; }
  };
  DG.role_vacant = {
    titre: 'Le second rôle du Bosco', libelle: 'Tenir ce rôle',
    corps: function (d, ctx) {
      return '<p class="dialogue-phrase">Cette semaine, le Bosco tient un des rôles vacants, avec ses deux pouvoirs.</p>' +
        choixListe(d, 'role', FQ.rolesVacants(ctx.etat).map(function (r) { return [r, '<strong>' + esc(D.roles[r].nom) + '</strong> — ' + esc(D.roles[r].service)]; }));
    },
    valider: function (d, ctx) { return d.champs.role ? [{ type: 'choisir_role_vacant', par: ctx.acteur.id, role: d.champs.role }] : 'Quel rôle ?'; }
  };

  /* ---- pouvoirs */
  DG.pouvoir = {
    titre: function (d) { return D.pouvoirs[d.arg].nom; },
    libelle: function (d, ctx) { return ctx.etat.effacement >= 5 ? 'Annoncer' : 'Lancer'; },
    corps: function (d, ctx) {
      var etat = ctx.etat, id = d.arg, p = D.pouvoirs[id], m = ctx.acteur, e = etat.effacement, compte = e <= 2;
      var s = '<p class="dialogue-phrase">' + esc(p.texte) + '</p>';
      s += '<p class="note">' + (e <= 3 ? 'Coût : ' + p.cout + ' Souffle. Tu en as ' + m.souffle + '.' : (e === 4 ? 'Coût : un carton. Il t\u2019en reste ' + m.cartesPouvoir + '.' : 'Sur parole : rien ne se compte.')) + '</p>';
      if (id === 'dernier_appel' || id === 'ration_chaude' || id === 'veille_prolongee' || (id === 'bien_vu' && !compte) || id === 'main_forte' || id === 'changement_d_amure') {
        s += '<p class="etiq">Pour qui</p>' + choixMarins(ctx, d, 'cible', [m.id], true, false);
      }
      if (id === 'bien_vu' && compte) {
        var lignes = FQ.lignesDu(etat, etat.date).filter(function (l) { return l.type === 'manoeuvre' && l.statut === 'faite' && l.par !== m.id && (l.marques || []).indexOf('bien_vu') === -1 && l.milles > 0; });
        s += '<p class="etiq">Quelle manœuvre d\u2019aujourd\u2019hui</p>' + (lignes.length ? choixListe(d, 'ligne', lignes.map(function (l) { return [String(l.n), esc(FQ.phraseLigne(etat, l).texte)]; }))
          : H.vide('Aucune manœuvre d\u2019un autre marin à doubler pour l\u2019instant.'));
      }
      if (id === 'main_forte' && compte && d.champs.cible) {
        var dues = FQ.manoeuvresDues(etat, d.champs.cible), rang = D.tailles.indexOf(m.taille);
        s += '<p class="etiq">Quelle manœuvre</p>' + (dues.length ? choixListe(d, 'manoeuvre', dues.map(function (x) { return [x.manoeuvre, esc(D.manoeuvres[x.manoeuvre].nom) + ' <span class="note">(taille ' + D.manoeuvres[x.manoeuvre].taille + ')</span>']; }))
          : H.vide(H.prenom(etat, d.champs.cible) + ' ne doit plus rien aujourd\u2019hui.'));
        var choisie = d.champs.manoeuvre ? D.manoeuvres[d.champs.manoeuvre] : null;
        if (choisie && D.tailles.indexOf(choisie.taille) > rang) {
          var libres = etat.reglages.tableau.filter(function (x) { return FQ.libreAuTableau(etat, x) && D.tailles.indexOf(D.manoeuvres[x].taille) <= rang; });
          s += '<p class="note">Trop grande pour toi : tu fais à la place une manœuvre à ta mesure, et elle compte pour ' + esc(H.prenom(etat, d.champs.cible)) + '.</p>' +
            choixListe(d, 'aLaPlace', libres.map(function (x) { return [x, esc(D.manoeuvres[x].nom)]; }));
        }
      }
      if (id === 'changement_d_amure' && compte && d.champs.cible) {
        var f = FQ.fondDuJour(etat, d.champs.cible);
        s += '<p class="ligne-lue">' + esc(H.maj(D.manoeuvres[f].court)) + ' de ' + esc(H.prenom(etat, d.champs.cible)) + ' passe à demain, en plus de son quart.</p>';
      }
      if (id === 'echange_de_quarts') { s += '<p class="etiq">Deux marins qui sont d\u2019accord</p>' + choixMarins(ctx, d, 'marins', [], true, true); }
      if (id === 'route_libre') { s += '<p class="ligne-lue">La carte tirée ce lundi est écartée ; le Bosco en tire une autre. Une fois par semaine.</p>'; }
      if (id === 'tous_sur_le_pont') { s += '<p class="ligne-lue">Cinq minutes, tout le monde, sur un seul chantier : dix milles pour le bateau.</p>'; }
      return s + REGLE_D_OR;
    },
    valider: function (d, ctx) {
      var id = d.arg, c = d.champs, ev = { type: 'lancer_pouvoir', par: ctx.acteur.id, pouvoir: id }, compte = ctx.etat.effacement <= 2;
      if (c.cible) { ev.cible = c.cible; }
      if (id === 'bien_vu' && compte) { if (!c.ligne) { return 'Quelle manœuvre veux-tu doubler ?'; } ev.ligne = +c.ligne; }
      if (id === 'main_forte' && compte) { ev.manoeuvre = c.manoeuvre; ev.aLaPlace = c.aLaPlace; }
      if (id === 'changement_d_amure' && c.cible) { ev.manoeuvre = FQ.fondDuJour(ctx.etat, c.cible); }
      if (id === 'echange_de_quarts') { ev.marins = (c.marins || []).slice(0, 2); }
      return [ev];
    }
  };

  /* ---- permissions */
  function joursGrasseMatinee(etat) {
    var opts = [];
    [5, 6].forEach(function (j) { var jr = FQ.plusJours(H.lundi(etat), j); if (jr >= etat.date) { opts.push([jr, H.maj(D.joursLongs[j])]); } });
    return opts;
  }
  DG.permission = {
    titre: function (d) { return D.permissions[d.arg].nom; }, libelle: 'Prendre',
    corps: function (d, ctx) {
      var p = D.permissions[d.arg], s = '<p class="note">Coût : ' + p.cout + ' Souffle. Tu en as ' + ctx.acteur.souffle + '.</p>';
      if (d.offrir) { s += '<p class="etiq">Pour qui</p>' + choixMarins(ctx, d, 'pour', [ctx.acteur.id], false, false); }
      if (p.grasseMatinee) { s += '<p class="etiq">Quel matin</p>' + choixListe(d, 'le', joursGrasseMatinee(ctx.etat)); }
      if (p.volontaire) { s += '<p class="etiq">Le volontaire qui sert</p>' + choixMarins(ctx, d, 'volontaire', [d.champs.pour || ctx.acteur.id], false, false); }
      return s + (p.note ? '<p class="note">' + esc(H.maj(p.note)) + '.</p>' : '');
    },
    valider: function (d, ctx) {
      if (d.offrir && !d.champs.pour) { return 'À qui l\u2019offres-tu ?'; }
      return [{ type: 'prendre_permission', par: ctx.acteur.id, permission: d.arg, pour: d.champs.pour || undefined, le: d.champs.le || undefined, volontaire: d.champs.volontaire || undefined }];
    }
  };

  /* ---- une ligne du Livre */
  DG.ligne = {
    titre: 'Une ligne du Livre', sansValider: true,
    corps: function (d, ctx) {
      var etat = ctx.etat, l = FQ.ligneN(etat, +d.arg), m = ctx.acteur;
      if (!l) { return '<p class="dialogue-phrase">Cette ligne n\u2019existe plus.</p>'; }
      var p = FQ.phraseLigne(etat, l), s = '<p class="dialogue-phrase">' + esc(p.texte) + '</p>' + (p.effet ? '<p class="note">' + esc(p.effet) + '</p>' : '');
      if (!m) { return s + '<p class="note">Touche d\u2019abord ton portrait pour agir sur cette ligne.</p>'; }
      s += '<div class="rangee rangee--colonne">';
      if (l.par === m.id && l.date === etat.date && l.statut === 'faite') { s += H.btn('Annuler : ce n\u2019était pas le bon bouton', 'ligne_geste', 'annuler', { arg2: l.n }); }
      if (l.par !== m.id && l.date === etat.date && l.statut === 'faite') {
        s += H.btn('À reprendre', 'ligne_geste', 'a_reprendre', { arg2: l.n, picto: 'retour' });
        s += H.btn('À voir au carré', 'ligne_geste', 'a_voir', { arg2: l.n, picto: 'plume' });
      }
      if (l.statut === 'faite' && l.par !== m.id) { s += H.btn('Ce n\u2019était pas fait (Bosco)', 'ligne_geste', 'fausse', { arg2: l.n, picto: 'croix' }); }
      if (l.statut === 'en_attente') { s += H.btn('Contresigner (adulte désigné)', 'ligne_geste', 'contresigner', { arg2: l.n, picto: 'coche' }); }
      s += '</div><p class="note">«\u00a0À reprendre\u00a0» ne retire rien au marin : la manœuvre se refait, et se recompte.</p>';
      return s;
    }
  };

  /* ---- sablier de console (simulé) */
  DG.sablier = {
    titre: 'Sablier de console', libelle: 'Arrêter le sablier',
    ouvrir: function (d, ctx) {
      var enfants = ctx.etat.membres.filter(function (m) { return !m.adulte; });
      if (ctx.acteur && !ctx.acteur.adulte) { d.champs.qui = ctx.acteur.id; } else if (enfants.length === 1) { d.champs.qui = enfants[0].id; }
      d.champs.minutes = d.champs.minutes || '30';
    },
    corps: function (d, ctx) {
      var etat = ctx.etat, weekend = FQ.jourSemaine(etat.date) >= 5, du = weekend ? etat.reglages.console.weekend : etat.reglages.console.semaine;
      var s = '<p class="etiq">Qui joue</p>' + choixMarins(ctx, d, 'qui', etat.membres.filter(function (m) { return m.adulte; }).map(function (m) { return m.id; }), false, false);
      s += '<div class="sablier">' + picto('sablier', 56) + '<p><strong>' + du + ' minutes</strong> ' + (weekend ? 'le week-end' : 'en semaine') + '.</p></div>';
      s += '<label class="champ"><span class="etiq">Minutes écoulées quand la console s\u2019éteint</span><input type="range" data-champ="minutes" data-vivant="1" min="0" max="' + (du + 45) + '" step="5" value="' + esc(d.champs.minutes) + '">' +
        '<output id="sablier-lu">' + esc(d.champs.minutes) + ' min</output></label>';
      return s + '<p class="note">Au-delà du sablier, n\u2019importe qui peut signaler une brèche — sans nom.</p>' + SIMULE;
    },
    valider: function (d) {
      if (!d.champs.qui) { return 'Qui joue ?'; }
      return [{ type: 'lancer_sablier', par: d.champs.qui }, { type: 'arreter_sablier', par: d.champs.qui, minutes: +d.champs.minutes }];
    },
    apres: function (d, ctx) {
      var s = FQ.vue(ctx.etat).sabliers[d.champs.qui];
      return s && s.depassement ? H.prenom(ctx.etat, d.champs.qui) + ' a dépassé le sablier de ' + s.depassement + ' minutes. Une brèche peut être signalée.'
        : 'Console éteinte au sablier.';
    }
  };

  /* ---- le Règlement, au carré */
  DG.regle = {
    titre: 'Écrire la règle', libelle: 'Inscrire au Règlement',
    ouvrir: function (d) { d.champs.action = d.champs.action || 'amender'; },
    corps: function (d, ctx) {
      var etat = ctx.etat, s = choixListe(d, 'action', [['amender', 'Amender une règle'], ['ajouter', 'Voter une règle nouvelle'], ['retirer', 'Retirer une règle']]);
      if (d.champs.action !== 'ajouter') { s += '<p class="etiq">Laquelle</p>' + choixListe(d, 'regle', etat.reglement.map(function (r) { return [r.id, esc(r.texte)]; })); }
      if (d.champs.action !== 'retirer') { s += champTexte(d, 'texte', d.champs.action === 'ajouter' ? 'La règle nouvelle' : 'L\u2019amendement', 200); }
      return s + '<p class="note">Six règles au plus, sans compter celle qui dit que le Règlement ne se change qu\u2019au carré.</p>';
    },
    valider: function (d) {
      var c = d.champs;
      if (c.action === 'ajouter') { return [{ type: 'modifier_reglement', action: 'ajouter', regle: { texte: c.texte } }]; }
      if (!c.regle) { return 'Quelle règle ?'; }
      return [{ type: 'modifier_reglement', action: c.action, regle: c.regle, texte: c.texte }];
    }
  };
  DG.alleger = {
    titre: 'Alléger le jeu', libelle: 'Alléger',
    corps: function (d, ctx) {
      var e = ctx.etat.effacement, x = D.effacement[Math.min(6, e + 1)];
      return '<p class="dialogue-phrase">Étape ' + x.etape + ' — ' + esc(x.nom) + '.</p><dl class="fiche"><dt>Poste</dt><dd>' + esc(x.poste) + '</dd><dt>Quart</dt><dd>' + esc(x.quart) +
        '</dd><dt>Souffle</dt><dd>' + esc(x.souffle) + '</dd><dt>Pouvoirs</dt><dd>' + esc(x.pouvoirs) + '</dd><dt>Tablette</dt><dd>' + esc(x.tablette) + '</dd></dl>' +
        '<p class="note">On n\u2019allège pas par punition : on allège parce que cela tient tout seul. Il n\u2019y a pas de retour en arrière.</p>';
    },
    valider: function () { return [{ type: 'alleger' }]; }
  };
  var A_GARDER = ['le carré, deux dimanches par mois', 'le coup de sifflet unique', 'le pavillon gris', 'la trêve', 'la cale', 'une escale par mois', 'les milles', 'le Souffle', 'les cartes', 'la tablette'];
  DG.desarmer = {
    titre: 'Le dernier carré', libelle: 'Désarmer le bateau',
    ouvrir: function (d) { d.champs.garde = d.champs.garde || A_GARDER.slice(0, 6); },
    corps: function (d) {
      return '<p class="dialogue-phrase">Que garde-t-on, maintenant que le bateau rentre ?</p><div class="choix-liste" role="group">' + A_GARDER.map(function (x) {
        var on = d.champs.garde.indexOf(x) >= 0;
        return '<button type="button" class="choix' + (on ? ' est-choisi' : '') + '" data-action="choix_multi" data-arg="garde" data-arg2="' + esc(x) + '" aria-pressed="' + on + '"><span class="choix-marque">' + (on ? picto('coche', 16) : '') + '</span><span>' + esc(H.maj(x)) + '</span></button>';
      }).join('') + '</div><p class="note">Ce qui n\u2019est pas coché est laissé à quai. Le Livre de bord et la Carte restent, pour lire.</p>';
    },
    valider: function (d) {
      return [{ type: 'desarmer', garde: A_GARDER.filter(function (x) { return d.champs.garde.indexOf(x) >= 0; }), abandonne: A_GARDER.filter(function (x) { return d.champs.garde.indexOf(x) === -1; }) }];
    }
  };

  /* ---- lectures */
  DG.pourquoi = {
    titre: 'Pourquoi ce n\u2019est pas pareil ?', sansValider: true, large: true,
    corps: function (d, ctx) {
      var enfants = ctx.etat.membres.filter(function (m) { return !m.adulte; });
      return '<p class="dialogue-phrase">Chacun prend des manœuvres à sa taille ou au-dessus. Un quart demande le même effort à 8 ans et à 11 ans : ce n\u2019est pas la même manœuvre, c\u2019est le même quart.</p>' +
        '<div class="cote-a-cote">' + enfants.map(function (m) { return E.carteDeMarin(ctx, m, true); }).join('') + '</div>';
    }
  };
  DG.sillage = {
    titre: 'Le point de la semaine', sansValider: true,
    corps: function (d, ctx) {
      var etat = ctx.etat, h = etat.historique.filter(function (x) { return String(x.semaine) === String(d.arg); })[0];
      if (!h) { return '<p class="dialogue-phrase">Pas de point porté cette semaine-là.</p>'; }
      var sans = etat.effacement >= 5 && (h.traversee || 1) >= 5;
      return '<p class="dialogue-phrase">Semaine ' + h.semaine + ' — ' + esc(FQ.dateLongue(h.date)) + '.</p><dl class="fiche">' +
        (sans ? '' : '<dt>Milles de la semaine</dt><dd>' + FQ.nombre(h.milles) + '</dd><dt>Depuis le premier jour</dt><dd>' + FQ.nombre(h.cumul) + '</dd>') +
        '<dt>Fanaux</dt><dd>' + h.fanaux + ' sur 7</dd><dt>Bosco</dt><dd>' + esc(H.prenom(etat, h.bosco)) + '</dd><dt>Carte Météo</dt><dd>' + (h.meteo && D.meteo[h.meteo] ? esc(D.meteo[h.meteo].nom) : 'aucune') + '</dd></dl>';
    }
  };
  DG.liege = {
    titre: 'Le tableau de liège', sansValider: true, large: true,
    corps: function (d, ctx) {
      var etat = ctx.etat, v = ctx.vue;
      var s = '<p class="note">La variante sans écran : un tableau de liège dans la cuisine, des cartons épinglés, un aimant par marin. La tablette n\u2019en est que le reflet.</p><div class="liege">';
      s += '<div class="liege-colonne"><p class="liege-titre">À faire</p>';
      etat.membres.forEach(function (m) {
        var q = v.quart[m.id];
        if (q.present && q.fond.etat === 'a_faire') { s += '<div class="carton">' + V.medaillon(m, 24) + '<span>' + esc(D.manoeuvres[q.fond.manoeuvre].nom) + '</span></div>'; }
      });
      FQ.manoeuvresDuJour(etat, null).filter(function (x) { return x.etat === 'libre'; }).slice(0, 6).forEach(function (x) { s += '<div class="carton"><span class="punaise"></span><span>' + esc(D.manoeuvres[x.id].nom) + '</span></div>'; });
      s += '</div><div class="liege-colonne"><p class="liege-titre">Fait aujourd\u2019hui</p>';
      var faites = FQ.lignesDu(etat, etat.date).filter(function (l) { return l.type === 'manoeuvre' && l.statut === 'faite' && l.manoeuvre; });
      faites.forEach(function (l) { s += '<div class="carton carton--fait">' + V.medaillon(FQ.membre(etat, l.par), 24) + '<span>' + esc(D.manoeuvres[l.manoeuvre].nom) + '</span></div>'; });
      if (!faites.length) { s += '<p class="note">Rien encore.</p>'; }
      s += '</div><div class="liege-colonne"><p class="liege-titre">Le bord</p><div class="carton carton--epingle"><span class="punaise"></span><span>' +
        (etat.semaine.meteo.carte ? 'Météo : ' + esc(D.meteo[etat.semaine.meteo.carte].nom) : 'Carte Météo : à tirer') + '</span></div>' +
        '<div class="carton carton--epingle"><span class="punaise"></span><span>Fanaux : ' + v.fanaux + ' sur 7</span></div>' +
        '<div class="carton carton--epingle"><span class="punaise"></span><span>Brèches : ' + v.brechesOuvertes.length + '</span></div>' +
        '<div class="carton carton--epingle"><span class="punaise"></span><span>Bosco : ' + esc(H.prenom(etat, v.bosco)) + '</span></div></div>';
      return s + '</div>' + SIMULE;
    }
  };
  DG.livre_imprime = {
    titre: 'Le Livre imprimé', sansValider: true, large: true,
    corps: function (d, ctx) {
      var etat = ctx.etat, mercis = etat.journal.filter(function (l) { return l.type === 'merci'; });
      var tenues = etat.journal.filter(function (l) { return l.type === 'escale' && l.action === 'tenue'; }).length;
      var s = '<div class="imprime"><div class="imprime-couverture"><p class="etiq">Livre de bord</p><p class="imprime-titre"><em>' + esc(etat.bateau.nom) + '</em></p><p>' + esc(etat.bateau.portAttache) + ', 2027</p>' + picto('ancre', 40) + '</div>';
      s += '<div class="imprime-page"><p class="etiq">L\u2019année, en quelques lignes</p><ul><li>' + FQ.nombre(etat.navire.cumul) + ' milles, tous ensemble</li><li>' + etat.historique.length + ' points portés le dimanche</li>' +
        '<li>' + V.pluriel(etat.breches.length, 'brèche', 'brèches') + ', ' + etat.breches.filter(function (b) { return b.refermeeLe; }).length + ' refermées</li>' +
        (tenues ? '<li>' + V.pluriel(tenues, 'escale tenue', 'escales tenues') + ' dans ces pages</li>' : '') + '</ul><p class="note">Aucun total par marin : le Livre n\u2019en a jamais tenu.</p></div>';
      s += '<div class="imprime-page"><p class="etiq">Les mercis</p>' + (mercis.length ? '<ul class="imprime-mercis">' + mercis.slice(-8).map(function (l) {
        return '<li>«\u00a0' + esc(l.texte) + '\u00a0» <span class="note">' + esc(H.prenom(etat, l.par)) + ' à ' + esc(H.prenom(etat, l.a)) + ', ' + esc(FQ.dateCourte(l.date)) + '</span></li>';
      }).join('') + '</ul>' : '<p class="note">Pas de merci dans ces pages.</p>') + '</div></div>';
      return s + '<p class="simule">Impression simulée dans ce démonstrateur : aucune page ne sort d\u2019une imprimante.</p>';
    }
  };
  DG.reinitialiser = {
    titre: 'Réinitialiser le démonstrateur', libelle: 'Réinitialiser', special: 'reinitialiser',
    corps: function () { return '<p class="dialogue-phrase">Le Récit repart du premier pas. Ce qui a été joué en mode Libre est effacé.</p>'; }
  };
  DG.exemples = {
    mercis: D.mercisExemples, initiatives: D.initiativesExemples
  };
})(typeof window !== 'undefined' ? window : globalThis);
