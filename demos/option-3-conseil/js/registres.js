/* Option 3 — Le Conseil. Les registres : la Charte, le Grand Livre, le coin des adultes. */
(function () {
  'use strict';
  var A = window.FQ3App, D = A.D, E = A.E, I = A.I, X = A.actions;
  var esc = A.esc, bouton = A.bouton, marque = A.marque, prenom = A.prenom, insigne = A.insigne, f = A.f;
  function etape() { return E.etapeIndex(A.etat); }
  function enfants(s) { return s.membres.filter(function (x) { return x.statut === 'enfant'; }); }
  function adultes(s) { return s.membres.filter(function (x) { return x.statut === 'adulte'; }); }
  function pouces(p) {
    if (!p) return '';
    return '<span class="pouces">' + Object.keys(p).map(function (id) { return '<span title="' + esc(prenom(id)) + ' : ' + D.POUCES[p[id]] + '">' + marque(id, 22) + I.pouce(p[id]) + '</span>'; }).join('') + '</span>';
  }

  /* ------------------------------------------------------------------ */
  /* La Charte                                                            */
  /* ------------------------------------------------------------------ */
  function etatRegle(s, r) {
    if (r.statut === 'essai') return 'À l\'essai — revue au conseil du ' + A.jourCourt(E.dateDeRevue(s, r));
    if (r.statut === 'provisoire') return 'Décision provisoire des adultes — on en reparle le ' + A.jourCourt(E.dateDeRevue(s, r));
    if (r.statut === 'adoptee') return 'Adoptée le ' + A.jourCourt(r.adopteeLe) + (r.reecrite ? ', réécrite' : '');
    return r.statut === 'retiree' ? 'Retirée' : 'Abandonnée';
  }
  A.ecrans.charte = function (s) {
    var c = s.charte, regles = E.reglesActives(s), enf = enfants(s);
    var compte = '<p class="compte-charte"><span>Socle ' + c.socle.length + ' sur 7</span><span>Règles communes ' + regles.length + ' sur 12</span><span>Accords : ' +
      enf.map(function (x) { return esc(x.prenom) + ' ' + E.accordsDe(s, x.id).length + ' sur 3'; }).join(', ') + '</span></p>';
    var socle = '<section class="etage socle"><header><h2>' + I.cadenas() + 'Le Socle</h2>' + I.sceau('sceau') + '</header>' +
      (c.socle.length ? '<ol class="regles-socle">' + c.socle.map(function (k) { return '<li><p>' + esc(k.texte) + '</p><p class="raison">' + esc(k.raison) + '</p></li>'; }).join('') + '</ol>' +
        '<p class="signatures">' + adultes(s).map(function (x) { return '<span class="paraphe">' + esc(x.prenom) + '</span>'; }).join('') + '</p>'
        : '<p class="vide">Le Socle n\'est pas encore écrit : les adultes l\'écrivent avant le conseil fondateur.</p>') +
      (c.questionsAuSocle.length ? '<h3>Questions posées au Socle</h3>' + c.questionsAuSocle.map(function (q) {
        return '<div class="question-socle"><p>' + marque(q.auteur, 26) + '<span class="main">' + esc(q.texte) + '</span></p>' + (q.reponse ? '<p class="raison">Réponse du ' + A.jourCourt(q.reponduLe) + ' : ' + esc(q.reponse) + '</p>' : '<p class="note">Les adultes doivent une raison au prochain conseil.</p>') + '</div>';
      }).join('') : '') +
      (etape() < 3 && s.semaine > 0 ? '<p>' + bouton('Poser une question au Socle', 'question-socle', {}) + '</p>' : '') +
      (c.usagesDuSocle.length ? '<details><summary>Les usages du Socle (' + c.usagesDuSocle.length + ')</summary><ul class="usages">' + c.usagesDuSocle.map(function (u) {
        var k = E.trouver(c.socle, u.socle);
        return '<li><b>' + A.jourCourt(u.date) + '</b> — idée écartée : « ' + esc(u.idee) + ' ». Motif (' + esc(prenom(u.par)) + ') : ' + esc(u.motif) + (k ? ' <span class="note">Règle touchée : ' + esc(k.texte) + '</span>' : '') + '</li>';
      }).join('') + '</ul></details>' : '') + '</section>';
    var communes = '<section class="etage communes"><header><h2>Les règles communes</h2></header>' + (regles.length ? '<div class="cartes-regles">' + regles.map(function (r) {
      return '<article class="regle ' + r.statut + '"><p class="numero">' + (r.numero ? 'n° ' + r.numero : r.statut === 'provisoire' ? 'provisoire' : 'à l\'essai') + '</p><p class="texte">' + esc(r.texte) + '</p>' +
        (r.rappel ? '<p class="note">Rappel : ' + esc(r.rappel) + '</p>' : '') + '<p class="etat">' + esc(etatRegle(s, r)) + '</p>' + pouces(r.pouces) + '</article>';
    }).join('') + '</div>' : '<p class="vide">Aucune règle commune pour l\'instant. Une règle naît d\'un sujet de la Boîte.</p>') + '</section>';
    var accords = '<section class="etage accords-etage"><header><h2>Les accords</h2></header>' + (c.accords.length ? enf.map(function (x) {
      var l = c.accords.filter(function (a) { return a.etats[x.id] && a.etats[x.id].statut !== 'clos'; });
      return '<div class="accords-de"><h3>' + marque(x.id, 30) + esc(x.prenom) + '</h3>' + (l.length ? l.map(function (a) {
        var st = a.etats[x.id];
        return '<article class="accord"><p class="droit">' + esc(a.droit) + '</p><p class="contre">contre</p><p class="resp">' + esc(a.responsabilite) + '</p><p class="note">Le signe : ' + esc(a.signe) + '</p><p class="note">' + esc(a.clause) + '</p>' +
          '<p class="etat">' + { actif: 'actif', suspendu: 'suspendu jusqu\'au conseil', revision: 'en révision : cadre du Socle jusqu\'au conseil' }[st.statut] + (a.ecrans && st.dette ? ' — ' + st.dette + ' minutes à rendre' : '') + '</p>' +
          (st.statut === 'actif' && etape() < 4 ? bouton('Le signe manque', 'accord-suspendre', { a: a.id, m: x.id }, 'petit') : '') + '</article>';
      }).join('') : '<p class="vide">Aucun accord.</p>') + '</div>';
    }).join('') : '<p class="vide">Aucun accord.</p>') + '</section>';
    var ages = '<section class="etage ages"><header><h2>L\'article des âges</h2></header>' + (c.articlesDesAges.length ? '<ul class="articles">' + c.articlesDesAges.map(function (g) {
      var cadet = E.cadet(s);
      return '<li><p>' + esc(g.texte) + '</p><p class="raison">' + esc(g.raison) + '</p>' + (g.echeance ? '<p class="note">' + esc(cadet.prenom) + ' l\'aura ' + esc(g.echeance) + '.</p>' : '') + '</li>';
    }).join('') + '</ul>' : '<p class="vide">Aucune différence écrite.</p>') + '</section>';
    return '<div class="defile"><div class="charte-ecran"><h1>La Charte</h1>' + compte +
      (etape() === 4 ? '<p>' + bouton('Imprimer la charte pour le frigo (simulé)', 'imprimer-charte', {}) + '</p>' : '') + socle + communes + accords + ages + '</div></div>';
  };
  X['question-socle'] = function () {
    if (A.mode === 'recit') { A.billet('Mode Récit : pour agir, passez en mode Libre.'); return; }
    A.ecran = 'boite'; X.depot({ p: 'demande' }); A.ui.f['d.genre'] = 'question_socle'; A.ui.f['d.texte'] = 'J\'aimerais savoir pourquoi '; A.rendre();
  };
  X['accord-suspendre'] = function (d) { A.envoyer({ type: 'accord_suspendre', accord: d.a, enfant: d.m, par: A.acteur }, { billet: 'Accord suspendu jusqu\'au conseil.' }); };
  X['imprimer-charte'] = function () { A.billet('Impression de la charte : simulé dans ce démonstrateur.'); };

  /* ------------------------------------------------------------------ */
  /* Le Grand Livre                                                       */
  /* ------------------------------------------------------------------ */
  function titrePage(p) {
    if (p.genre === 'fondateur') return 'Conseil fondateur';
    if (p.genre === 'acquis') return 'Acquis — ' + p.titre;
    if (p.genre === 'photo') return 'Page du cahier — conseil n° ' + p.conseil;
    if (p.conseil === null || p.conseil === undefined) return D.FORMATS[p.format].nom;
    return (p.format === 'grand' ? 'Grand Conseil' : 'Conseil') + ' n° ' + p.conseil;
  }
  function synthese(s) {
    var y = E.synthese(s), l = [];
    if (!s.dimanches.length) return '';
    l.push(A.pluriel(y.tenus, 'conseil tenu', 'conseils tenus') + (y.minimaux ? ', dont ' + A.pluriel(y.minimaux, 'minimal', 'minimaux') : ''));
    if (y.vacances) l.push(A.pluriel(y.vacances, 'dimanche') + ' en vacances');
    if (y.sautes) l.push(A.pluriel(y.sautes, 'dimanche sauté', 'dimanches sautés'));
    if (y.horsEcran) l.push(A.pluriel(y.horsEcran, 'dimanche') + ' hors écran');
    return '<p class="synthese">' + l.join(' ; ') + '</p>';
  }
  function comptes(c, s) { return s.membres.map(function (x) { return c[x.id] === undefined ? '' : '<span>' + marque(x.id, 22) + c[x.id] + '</span>'; }).join(''); }
  function pageLivre(s, p) {
    var h = '<p class="date-page">' + esc(A.jourLong(p.date)) + ' ' + p.date.slice(0, 4) + '</p><h2>' + esc(titrePage(p)) + '</h2>';
    if (p.genre === 'acquis') {
      var e = E.trouver(s.engagements, p.engagement), conf = e && e.confirmation;
      return h + '<p class="auteur">' + marque(p.membre, 40) + esc(prenom(p.membre)) + '</p><p class="main grande">' + esc(p.phrase) + '</p>' +
        '<div class="photo-cadre">' + I.appareil() + '<span>cadre de photo — simulé dans ce démonstrateur</span></div>' +
        '<p class="note">' + (conf ? '« Ça tient toujours ? » — ' + esc(conf.reponse) + ', le ' + A.jourCourt(conf.date) + '.' : 'Dans quatre conseils, on demandera une fois : « Ça tient toujours ? »') + '</p>';
    }
    if (p.genre === 'photo') {
      return h + '<div class="photo-cahier">' + I.cahier() + '<p class="main">' + esc(A.jourCourt(p.date)) + '</p></div><p class="note">page photographiée (simulé dans ce démonstrateur)</p>' +
        (p.roles && p.roles.presidence ? '<p class="note">Présidence : ' + esc(prenom(p.roles.presidence)) + '.</p>' : '');
    }
    if (p.genre === 'fondateur') {
      var fo = p.fondation;
      return h + '<p class="meta">' + p.dureeMin + ' minutes, de ' + p.heureDebut + ' à ' + p.heureFin + '</p>' +
        '<dl class="fondation"><dt>Le nom</dt><dd class="main">' + esc(fo.nomDuConseil) + '</dd><dt>L\'objet de parole</dt><dd>' + esc(fo.objetDeParole) + '</dd><dt>Le mot-signal</dt><dd class="main">' + esc(fo.motSignal) + ' !</dd>' +
        '<dt>Les coins</dt><dd>' + fo.coins.map(function (c) { return esc(prenom(c.membre)) + ' : ' + esc(c.coin); }).join(' ; ') + '</dd>' +
        '<dt>La Roue</dt><dd>' + fo.roue.map(function (id) { return marque(id, 26); }).join('<i class="fleche"></i>') + '</dd>' +
        (fo.releve ? '<dt>L\'Inventaire</dt><dd class="releve">' + comptes(fo.releve, s) + '<span class="note">cartes par personne, avant le premier échange</span></dd>' : '') + '</dl>' +
        '<h3>Les premiers engagements</h3><ul class="verdicts">' + fo.engagements.map(function (e) { return '<li>' + marque(e.membre, 26) + '<span class="main">' + esc(e.phrase) + '</span><span class="note">' + (e.mode === 'compte' ? 'seuil ' + e.seuil + ' sur ' + e.jours : 'au ressenti') + '</span></li>'; }).join('') + '</ul>' +
        '<h3>Les signatures</h3><p class="signatures">' + p.signatures.map(function (id) { return '<span class="paraphe">' + esc(prenom(id)) + '</span>'; }).join('') + '</p>';
    }
    var r = p.roles || {}, g = p.grand, d = p.defi, fant = p.fantaisie && E.trouver(D.FANTAISIES, p.fantaisie);
    return h + '<p class="meta">' + D.FORMATS[p.format].nom + (p.mode === 'retournee' ? ', dicté par le Scribe' : '') + ' — ' + p.dureeMin + ' minutes, levé à ' + p.heureFin + (p.reprise ? ' — conseil de reprise' : '') + '</p>' +
      '<p class="roles-page">' + D.ORDRE_ROLES.filter(function (k) { return r[k]; }).map(function (k) { return '<span>' + insigne(k, true) + esc(prenom(r[k])) + '</span>'; }).join('') + (p.copilote ? '<span class="note">copilote : ' + esc(prenom(p.copilote)) + '</span>' : '') + '</p>' +
      (p.partis && p.partis.length ? '<p class="note">' + p.partis.map(prenom).join(', ') + ' a quitté la table : conseil minimal.</p>' : '') +
      (fant ? '<p class="note">Carte Fantaisie : ' + esc(fant.titre) + '.</p>' : '') +
      (p.merci ? '<figure class="merci-garde">' + I.cadre(p.merci.dessin) + '<figcaption><span class="main">' + esc(p.merci.texte) + '</span><span class="note">' + esc(prenom(p.merci.de)) + ' à ' + esc(prenom(p.merci.pour)) + ' — dessiné par le Scribe (illustration simulée)</span></figcaption></figure>' : '') +
      (p.verdicts.some(function (v) { return v.verdict !== 'non_dit'; }) ? '<h3>Les verdicts</h3><ul class="verdicts">' + p.verdicts.map(function (v) {
        return '<li>' + marque(v.membre, 26) + '<span class="main">' + esc(v.phrase) + '</span><span class="leverdict">' + I.verdict(v.verdict) + D.VERDICTS[v.verdict] + (v.sortie ? ' — ' + D.SORTIES[v.sortie].nom.toLowerCase() : '') + (v.reformule ? ' — reformulé' : '') + (v.acquis ? ' — acquis' : '') + '</span></li>';
      }).join('') + '</ul>' : '') +
      (d && p.format !== 'eclair' ? '<h3>Le Défi</h3><p>' + esc(d.texte) + ' : ' + (d.nonConstate ? 'non constaté ce soir (' + d.compteur + ' sur ' + d.cible + ').' : d.tenu ? 'tenu.' : 'non tenu, ' + d.compteur + ' sur ' + d.cible + '.') + '</p>' : '') +
      (p.confirmations && p.confirmations.length ? '<p class="note">« Ça tient toujours ? » — ' + p.confirmations.map(function (c) { var e = E.trouver(s.engagements, c.engagement); return esc(e ? e.titre : '') + ' : ' + esc(c.reponse); }).join(' ; ') + '.</p>' : '') +
      (p.decisions.length ? '<h3>Les décisions</h3><ul class="decisions">' + p.decisions.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      (p.usages && p.usages.length ? '<p class="note">Socle opposé : ' + p.usages.map(function (u) { return '« ' + esc(u.idee) + ' » — ' + esc(u.motif); }).join(' ; ') + '</p>' : '') +
      (g ? '<h3>La saison</h3>' + (g.inventaire ? '<p class="releve"><span class="note">Inventaire — J0 :</span>' + comptes(g.inventaire.premier, s) + '<span class="note">aujourd\'hui :</span>' + comptes(g.inventaire.apres, s) + '</p>' : '') +
        '<p class="note">La charte : Socle ' + g.charte.socle + ', règles ' + g.charte.regles + ', accords ' + g.charte.accords + ', acquis ' + g.charte.acquis + '.</p>' +
        (Object.keys(g.fiertes).length ? '<ul class="fiertes">' + Object.keys(g.fiertes).map(function (id) { return '<li>' + marque(id, 26) + '<span class="main">' + esc(g.fiertes[id]) + '</span></li>'; }).join('') + '</ul>' : '') +
        (g.projet ? '<p>Projet de saison : <span class="main">' + esc(g.projet) + '</span></p>' : '') : '') +
      (p.signatures.length ? '<h3>Les signatures</h3><p class="signatures">' + p.signatures.map(function (id) { return '<span class="paraphe">' + esc(prenom(id)) + '</span>'; }).join('') + '</p>' : '') +
      (p.tempsDoux ? '<p class="note">Temps doux : ' + esc(p.tempsDoux.jeu) + ', ' + (p.tempsDoux.minutes === 20 ? 'vingt' : 'dix') + ' minutes.</p>' : '');
  }
  A.pageLivre = pageLivre; A.titrePage = titrePage;
  A.ecrans.livre = function (s) {
    var g = s.grandLivre;
    if (!g.length) return '<div class="defile"><div class="feuille etroite"><h1>Le Grand Livre</h1>' + I.registre('grand-registre') + '<p class="vide">Le Grand Livre s\'ouvrira au conseil fondateur.</p></div></div>';
    var i = A.ui.page === undefined || A.ui.page === null || !g[A.ui.page] ? g.length - 1 : +A.ui.page, p = g[i];
    var sommaire = '<ol class="sommaire">' + g.map(function (x, k) {
      return '<li><button type="button" data-a="page" data-i="' + k + '"' + (k === i ? ' aria-current="true"' : '') + '><span>' + esc(titrePage(x)) + '</span><span class="note">' + A.jourCourt(x.date) + '</span>' +
        (x.roles && x.roles.presidence ? marque(x.roles.presidence, 22) : x.membre ? marque(x.membre, 22) : '') + '</button></li>';
    }).join('') + '</ol>';
    var commande = etape() === 4 ? (s.effacement.livreCommande ? '<p class="note commande">Commandé. Il sera rangé avec les albums photo.</p>' : '<p class="commande">' + bouton('Commander le Grand Livre imprimé (simulé)', 'commander', {}, 'plein') + '</p>') : '';
    return '<div class="registre' + (A.ui.pageOuverte ? ' page-ouverte' : '') + '"><section class="page gauche"><h1>Le Grand Livre</h1>' + synthese(s) + commande + sommaire + '</section>' +
      '<section class="page droite" aria-live="polite"><button type="button" class="retour-sommaire bt petit" data-a="ui" data-k="pageOuverte" data-v="null">' + I.chevron('g') + 'Sommaire</button>' + pageLivre(s, p) +
      '<p class="folio">' + (i + 1) + ' / ' + g.length + '</p></section></div>';
  };
  X.page = function (d) { A.ui.page = +d.i; A.ui.pageOuverte = true; A.rendre(); var z = document.querySelector('.page.droite'); if (z) z.scrollTop = 0; };
  X.commander = function () { A.envoyer({ type: 'livre_commander' }, { billet: 'Commandé. Il sera rangé avec les albums photo.' }); };

  /* ------------------------------------------------------------------ */
  /* Le coin des adultes                                                  */
  /* ------------------------------------------------------------------ */
  var VOLETS = [['reglages', 'Réglages'], ['presence', 'Présence'], ['socle', 'Le Socle'], ['dire', 'Comment le dire'], ['effacement', 'L\'effacement'], ['roue', 'La Roue à deux, à trois, à cinq'], ['liege', 'Le tableau de liège']];
  function bascule(texte, cle, valeur, membre) {
    return '<button type="button" class="bascule' + (valeur ? ' oui' : '') + '" role="switch" aria-checked="' + !!valeur + '" data-a="reglage" data-c="' + cle + '" data-v="' + (!valeur) + '"' + (membre ? ' data-m="' + membre + '"' : '') + '><i></i><span>' + texte + '</span></button>';
  }
  function voletReglages(s) {
    var r = s.reglages, notif = E.notificationDuJour(s);
    return '<h2>Réglages</h2><div class="reglages">' +
      '<p class="rg"><span>Jour du conseil</span>' + A.choix('rg.jour', D.JOURS.map(function (j) { return [j, j.slice(0, 3)]; }), s.famille.creneau.jour, 'serre') + '</p>' +
      '<p class="rg"><span>Heure</span>' + A.choix('rg.heure', [['17:00', '17 h'], ['18:00', '18 h'], ['19:00', '19 h'], ['20:00', '20 h']], s.famille.creneau.heure, 'serre') + bouton('Appliquer', 'reglage-creneau', {}, 'petit') + '</p>' +
      '<p class="rg"><span>Format par défaut</span><span class="choix serre">' + ['ordinaire', 'court', 'minimal'].map(function (k) { return '<button type="button" class="bt ch' + (r.formatParDefaut === k ? ' pris' : '') + '" data-a="reglage" data-c="formatParDefaut" data-v="' + k + '">' + k + '</button>'; }).join('') + '</span></p>' +
      '<p class="rg"><span>Aide au Président</span><span class="choix serre">' + [['auto', 'selon l\'étape'], ['toujours', 'texte mot à mot'], ['jamais', 'titres seuls']].map(function (k) { return '<button type="button" class="bt ch' + (r.aideAuPresident === k[0] ? ' pris' : '') + '" data-a="reglage" data-c="aideAuPresident" data-v="' + k[0] + '">' + k[1] + '</button>'; }).join('') + '</span></p>' +
      '<p class="rg">' + bascule('Minute de bougeotte après le Défi', 'bougeotte', r.bougeotte) + '</p>' +
      '<p class="rg">' + bascule('Encoches visibles sur la Table', 'encochesSurLaTable', r.encochesSurLaTable) + '</p>' +
      '<p class="rg">' + bascule('Notification la veille du conseil', 'notification', r.notification) + '</p>' +
      '<div class="telephone-apercu">' + I.telephone() + '<p><b>' + esc(notif || 'Conseil demain, 3 sujets') + '</b><span>aperçu — simulé dans ce démonstrateur' + (notif ? '' : ' (envoyée la veille du conseil seulement)') + '</span></p></div>' +
      '<h3>Par personne</h3>' + s.membres.map(function (x) {
        return '<p class="rg membre">' + marque(x.id, 30) + '<b>' + esc(x.prenom) + '</b><span class="choix serre">' + [['roue', 'rôle selon la Roue'], ['garanti', 'un rôle à gestes au moins une semaine sur deux'], ['toujours', 'toujours un rôle à gestes']].map(function (k) {
          return '<button type="button" class="bt ch' + (x.gestes === k[0] ? ' pris' : '') + '" data-a="reglage" data-c="gestes" data-m="' + x.id + '" data-v="' + k[0] + '">' + k[1] + '</button>';
        }).join('') + '</span>' + bascule('garde ses encoches', 'gardeSesEncoches', x.gardeSesEncoches, x.id) + '</p>';
      }).join('') + '</div>';
  }
  function voletPresence(s) {
    /* Quatre semaines, une grille par semaine : chaque case fait 44 px, et rien ne défile en largeur. */
    var semaines = [], i, w, d;
    for (w = 0; w < 4; w++) {
      var jours = [];
      for (i = 0; i < 7; i++) jours.push(E.plusJours(s.date, w * 7 + i));
      semaines.push(jours);
    }
    var grilles = semaines.map(function (jours) {
      var tete = '<tr><th scope="col"><span class="hors-vue">Semaine du ' + A.jourCourt(jours[0]) + '</span></th>' + jours.map(function (j) { return '<th scope="col"' + (j === s.prochainConseil || E.nomDuJour(j) === s.famille.creneau.jour ? ' class="conseil"' : '') + '><span>' + E.nomDuJour(j).charAt(0).toUpperCase() + '</span>' + (+j.slice(8)) + '</th>'; }).join('') + '</tr>';
      var lignes = s.membres.map(function (x) {
        return '<tr><th scope="row">' + marque(x.id, 26) + '<span class="qui-est">' + esc(x.prenom) + '</span></th>' + jours.map(function (j) {
          var abs = E.estAbsent(s, x.id, j);
          return '<td><button type="button" class="jour-presence' + (abs ? ' absent' : '') + '" data-a="presence" data-m="' + x.id + '" data-j="' + j + '" aria-pressed="' + abs + '" aria-label="' + esc(x.prenom) + ', ' + A.jourLong(j) + (abs ? ' : absence' : '') + '"></button></td>';
        }).join('') + '</tr>';
      }).join('');
      return '<table>' + tete + lignes + '</table>';
    }).join('');
    var dimanches = [];
    d = s.prochainConseil || s.date;
    for (i = 1; i <= 6; i++) dimanches.push(E.plusJours(d, 7 * i));
    return '<h2>Présence</h2><p class="note">Toucher une case pour noter une absence ; la toucher encore pour l\'effacer. Les jours du conseil sont cerclés.</p><div class="grille-presence">' + grilles + '</div>' +
      '<h3>Mettre le conseil en vacances jusqu\'au…</h3>' + (s.presence.vacances ? '<p class="note">Le conseil est en vacances jusqu\'au ' + A.jourCourt(s.presence.vacances.jusquAu) + '. Les engagements dorment.</p>'
        : '<p>' + dimanches.map(function (j) { return bouton(A.jourCourt(j), 'vacances', { j: j }, 'petit'); }).join('') + '</p>');
  }
  function voletSocle(s) {
    var c = s.charte, libres = D.SOCLE_MODELES.filter(function (mo) { return !c.socle.some(function (k) { return k.modele === mo.id; }); });
    var choisi = E.trouver(libres, f('so.modele')) || libres[0];
    return '<h2>Le Socle</h2><p class="note">Sept règles au plus, chacune avec sa raison, signées par chaque adulte. Les enfants peuvent tout lire.</p><ol class="regles-socle">' + c.socle.map(function (k) {
      return '<li><p>' + esc(k.texte) + '</p><p class="raison">' + esc(k.raison) + '</p>' + bouton('Retirer du Socle', 'socle-retirer', { id: k.id }, 'petit') + '</li>';
    }).join('') + '</ol>' + (c.socle.length >= 7 ? '<p class="note">Le Socle a sept règles : pour ajouter, on retire.</p>' : choisi ? '<h3>Ajouter une règle à partir d\'un modèle</h3>' +
      A.choix('so.modele', libres.map(function (mo) { return [mo.id, mo.domaine]; }), choisi.id, 'serre') +
      '<label class="etiquette">La règle' + A.zone('so.texte.' + choisi.id, choisi.texte, 'rows="2"') + '</label><label class="etiquette">Sa raison (obligatoire)' + A.zone('so.raison.' + choisi.id, choisi.raison, 'rows="2"') + '</label>' +
      '<p>' + bouton('Signer à deux', 'socle-signer', { id: choisi.id }, 'plein') + '</p>' : '');
  }
  function voletDire() {
    return '<h2>Comment le dire</h2><div class="fiches">' + D.FICHES.map(function (x) {
      return '<article class="fiche"><h3>' + esc(x.quand) + '</h3><p class="main">' + esc(x.dire) + '</p><p class="note">plutôt que : ' + esc(x.plutot) + '</p></article>';
    }).join('') + '</div>';
  }
  function voletEffacement(s) {
    var i = etape(), e = D.ETAPES[s.effacement.etape], suivante = D.ORDRE_ETAPES[i + 1], precedente = D.ORDRE_ETAPES[i - 1], prop = s.effacement.etapeProposee;
    return '<h2>L\'effacement</h2><p class="note">L\'application est faite pour se retirer : chaque étape lui enlève quelque chose.</p><ol class="etapes-effacement">' + D.ORDRE_ETAPES.map(function (k, n) {
      var x = D.ETAPES[k];
      return '<li class="' + (n === i ? 'ici' : n < i ? 'passee' : '') + '"><h3>' + x.nom + ' <span class="note">' + x.quand + '</span></h3><p>' + esc(x.retire) + '</p></li>';
    }).join('') + '</ol><p class="note">Étape en cours : <b>' + e.nom + '</b>. ' + (prop ? 'Trois conseils de suite tenus dans la fenêtre : l\'étape « ' + D.ETAPES[prop].nom + ' » est proposée.' : suivante ? 'Critère de passage : trois conseils tenus de suite, à partir de la semaine ' + D.ETAPES[suivante].semaine + '.' : '') + '</p><p>' +
      (suivante ? bouton('Passer à l\'étape suivante : ' + D.ETAPES[suivante].nom, 'etape', { e: suivante }, 'plein') : '') +
      (i === 4 ? bouton('Reprendre l\'application', 'etape', { e: 'cahier' }) : precedente ? bouton('Revenir à l\'étape précédente : ' + D.ETAPES[precedente].nom, 'etape', { e: precedente }) : '') + '</p>';
  }
  function voletRoue() {
    return '<h2>La Roue à deux, à trois, à cinq</h2><p class="note">Aperçu calculé sur quatre semaines, avec des familles d\'exemple. Seule la famille Benali-Rousseau se joue dans ce démonstrateur.</p>' + D.FAMILLES_EXEMPLES.map(function (fam) {
      var sem = E.apercuRoue(fam.membres, 4), noms = {};
      fam.membres.forEach(function (x) { noms[x.id] = x.prenom + (x.age < 18 ? ' (' + x.age + ' ans)' : ''); });
      var roles = D.ORDRE_ROLES.filter(function (r) { return sem.some(function (w) { return w[r]; }); });
      return '<article class="apercu-roue"><h3>' + esc(fam.nom) + '</h3>' + (fam.note ? '<p class="note">' + esc(fam.note) + '</p>' : '') + '<table><tr><th></th>' + sem.map(function (w, n) { return '<th>semaine ' + (n + 1) + '</th>'; }).join('') + '</tr>' +
        roles.map(function (r) { return '<tr><th>' + insigne(r, true) + '</th>' + sem.map(function (w) { return '<td>' + esc(noms[w[r]] || '—') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></article>';
    }).join('');
  }
  function voletLiege(s) {
    function qr(n) { var h = '', k; for (k = 0; k < 25; k++) h += '<i class="' + (((k * 7 + n * 13) % 5 < 2 || k === 0 || k === 4 || k === 20) ? 'n' : '') + '"></i>'; return '<span class="qr">' + h + '</span>'; }
    var zones = [['Boîte', E.sujetsEnAttente(s).map(function (b) { return b.texte; })], ['À l\'essai', s.charte.regles.filter(function (r) { return r.statut === 'essai'; }).map(function (r) { return r.texte; })],
      ['Adopté', s.charte.regles.filter(function (r) { return r.statut === 'adoptee'; }).map(function (r) { return r.texte; })], ['Classé', s.boite.filter(function (b) { return b.statut === 'retire'; }).map(function (b) { return b.texte; })]];
    return '<h2>Le tableau de liège</h2><p class="note">Pour une famille qui préfère le papier : un panneau à quatre zones et des post-it à code. Leur lecture par la tablette est <b>simulée dans ce démonstrateur</b>.</p><div class="liege">' + zones.map(function (z, n) {
      return '<section><h3>' + z[0] + '</h3>' + (z[1].length ? z[1].slice(0, 3).map(function (t, k) { return '<p class="postit t' + ((n + k) % 3) + '">' + qr(n * 3 + k) + '<span class="main">' + esc(t.length > 58 ? t.slice(0, 56) + '…' : t) + '</span></p>'; }).join('') : '<p class="note">rien d\'épinglé</p>') + '</section>';
    }).join('') + '</div>';
  }
  A.ecrans.adultes = function (s) {
    if (!A.ui.code) {
      var saisi = A.ui.saisie || '';
      return '<div class="defile"><div class="feuille etroite pave-zone"><h1>' + I.cadenas() + 'Le coin des adultes</h1><p class="note">Ce que seuls les adultes modifient ; tout reste lisible par les enfants.</p>' +
        '<p class="points" aria-label="' + saisi.length + ' chiffres saisis">' + [0, 1, 2, 3].map(function (k) { return '<i class="' + (k < saisi.length ? 'plein' : '') + '"></i>'; }).join('') + '</p>' +
        '<div class="pave">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button type="button" class="bt" data-a="code" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div><p class="simule">Code du démonstrateur : 1234</p></div></div>';
    }
    var v = A.ui.volet || 'reglages', memoire = etape() === 4;
    var volets = VOLETS.filter(function (x) { return !(memoire && (x[0] === 'reglages' || x[0] === 'presence')); });
    if (!volets.some(function (x) { return x[0] === v; })) v = 'effacement';
    var corps = { reglages: voletReglages, presence: voletPresence, socle: voletSocle, dire: voletDire, effacement: voletEffacement, roue: voletRoue, liege: voletLiege }[v](s);
    return '<div class="adultes-ecran"><nav class="volets" aria-label="Volets du coin des adultes">' + volets.map(function (x) {
      return '<button type="button" data-a="ui" data-k="volet" data-v="' + x[0] + '"' + (x[0] === v ? ' aria-current="true"' : '') + '>' + x[1] + '</button>';
    }).join('') + '</nav><section class="volet defile">' + corps + '</section></div>';
  };
  X.code = function (d) {
    A.ui.saisie = (A.ui.saisie || '') + d.n;
    if (A.ui.saisie.length >= 4) {
      if (A.ui.saisie === String(A.etat.famille.codeAdultes || '1234')) { A.ui.code = true; A.ui.saisie = ''; A.rendre(); return; }
      A.ui.saisie = ''; A.rendre(); A.billet('Ce n\'est pas le code. Code du démonstrateur : 1234.'); return;
    }
    A.rendre();
  };
  X.reglage = function (d) {
    var v = d.v === 'true' ? true : d.v === 'false' ? false : d.v, ev = { type: 'reglage_changer', cle: d.c, valeur: v };
    if (d.m) ev.membre = d.m;
    A.envoyer(ev, { billet: 'Réglage noté.' });
  };
  X['reglage-creneau'] = function () {
    var s = A.etat;
    A.envoyer({ type: 'reglage_changer', cle: 'creneau', valeur: { jour: f('rg.jour', s.famille.creneau.jour), heure: f('rg.heure', s.famille.creneau.heure) } }, { billet: 'Le conseil se tiendra le ' + f('rg.jour', s.famille.creneau.jour) + '.' });
  };
  X.presence = function (d) {
    var abs = E.estAbsent(A.etat, d.m, d.j);
    A.envoyer({ type: 'presence_declarer', membre: d.m, du: d.j, au: d.j, present: abs });
  };
  X.vacances = function (d) { A.envoyer({ type: 'vacances_declarer', jusquAu: d.j }, { billet: 'Le conseil est en vacances jusqu\'au ' + A.jourCourt(d.j) + '.' }); };
  X['socle-retirer'] = function (d) { A.envoyer({ type: 'socle_retirer', id: d.id }, { billet: 'Règle retirée du Socle.' }); };
  X['socle-signer'] = function (d) {
    var mo = E.trouver(D.SOCLE_MODELES, d.id), s = A.etat;
    A.envoyer({ type: 'socle_signer', id: 'k' + mo.id.slice(1) + (E.trouver(s.charte.socle, 'k' + mo.id.slice(1)) ? 'b' : ''), modele: mo.id, domaine: mo.domaine, texte: (f('so.texte.' + mo.id, mo.texte) || '').trim(), raison: (f('so.raison.' + mo.id, mo.raison) || '').trim(),
      signataires: adultes(s).map(function (x) { return x.id; }) }, { billet: 'Règle signée par les deux adultes.' });
  };
  X.etape = function (d) { A.envoyer({ type: 'etape_passer', etape: d.e }, { billet: 'Étape : ' + D.ETAPES[d.e].nom + '.' }); };
})();
