/* Le Compagnonnage — les cinq écrans : Maison, Mon carnet, Carte, Trousseau, Livre d'or.
 * Chaque fonction lit l'état du moteur et rend du HTML ; rien n'est écrit « en dur ».
 * Les textes sont ceux du dossier de réalisation (§ 5).
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE, X = racine.FQ_DESSINS, A = racine.FQ_APP, esc = X.esc;
  var st = A.st, ui = A.ui, P = A.P;
  function S() { return st.etat; }
  function nb(n) { return E.enLettres(n); }
  function heure(h) { var p = h.split(":"); return +p[0] + " h" + (p[1] !== "00" ? " " + p[1] : ""); }
  function min1(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function sansPoint(s) { return s.replace(/[.\s]+$/, ""); }
  var JOURS_COURTS = ["", "lun", "mar", "mer", "jeu", "ven", "sam", "dim"];
  var JOURS_LONGS = ["", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  function joursDits(j) {
    if (j.length === 7) return "tous les jours";
    return A.liste(j.map(function (x) { return JOURS_LONGS[x]; }));
  }
  function metierDuPoste(modele) {
    var ex = D.POSTE[modele].exigence;
    return (ex.brevet || D.CLE[ex.cle].brevet).slice(0, 3);
  }
  function exigenceDite(modele) {
    var ex = D.POSTE[modele].exigence;
    if (ex.cle) return "la clé " + D.CLE[ex.cle].nom;
    return "le " + E.nomBrevet(ex.brevet);
  }
  function nomUsage(pid) {                         // « le dîner du mardi »
    var p = S().postes[pid], n = A.nomDuPoste(pid, "court");
    if (p.modele === "diner" && p.jours.length === 1) n += " du " + JOURS_LONGS[p.jours[0]];
    return n;
  }
  function nomOuvrage(id) {
    var fam = D.FAMILLES[st.famille];
    return (fam.ouvrage_saison || {})[id] || min1(D.OUVRAGE[id].nom);
  }

  // ====================================================================
  // Composants partagés
  // ====================================================================
  function ligneGeste(membre, gid, options) {
    var o = options || {}, g = E.geste(S(), membre, gid), def = D.GESTE[gid], sous = [];
    if (o.metier !== false) sous.push(D.METIER[def.brevet.slice(0, 3)].nom + ", " + D.NIVEAUX[def.brevet.slice(4)].nom);
    if (g.q < 3) {
      if (def.type === "ordinaire" && g.seuls.length) sous.push("seul " + g.seuls.length + " sur 3");
      if (def.type === "recit" && g.recits.length) {
        var c = E.recitsConfirmes(g), att = g.recits.length - c;
        sous.push((c ? nb(c) + " récit" + (c > 1 ? "s" : "") + " confirmé" + (c > 1 ? "s" : "") + " sur trois" : "") +
          (att ? (c ? ", " : "") + "un récit à confirmer" : ""));
      }
      if (def.type === "routine" && g.q > 0) sous.push("par le pli « " + D.PLI[def.pli].nom + " »");
      if (g.q === 1 && g.ailleurs) sous.push("vu ailleurs");
    } else {
      if (g.transmis_a.length) sous.push("montré à " + A.prenoms(g.transmis_a));
      if (g.montre_par) sous.push("montré par " + P(g.montre_par));
    }
    var montreurs = "";
    if (o.montreurs) {
      var qui = E.quiPeutMontrer(S(), gid).filter(function (m) { return m !== membre; });
      montreurs = '<span class="geste-montreurs" aria-label="' + (qui.length ? "Peut montrer : " + esc(A.prenoms(qui)) : "Personne ici ne peut encore le montrer") + '">' +
        qui.map(function (m) { return X.poincon(S(), m, { taille: 24 }); }).join("") + "</span>";
    }
    return '<button type="button" class="geste' + (S().membres[membre].pictogrammes ? " geste--picto" : "") + '" data-a="feuille" data-type="geste" data-membre="' + membre + '" data-geste="' + gid + '">' +
      (S().membres[membre].pictogrammes ? '<span class="geste-picto">' + X.picto(gid.slice(0, 3), 32) + "</span>" : "") +
      X.quart(g.q, 28) + '<span class="geste-texte"><span class="geste-nom">' + esc(A.maj(def.libelle)) + "</span>" +
      (sous.length ? '<span class="geste-sous">' + esc(sous.join(" — ")) + "</span>" : "") + "</span>" + montreurs + "</button>";
  }

  function jaugeEnfant(m, lundi, avecTenu) {
    var pris = E.minutesPrises(S(), m, lundi), ch = E.chargeSemaine(S(), m, lundi), pl = E.plafond(S(), m, lundi), h;
    h = '<div class="charge"><div class="charge-tete">' + X.poincon(S(), m, { taille: 28 }) + '<span class="charge-nom">' + esc(P(m)) + "</span></div>" +
      X.jauge(pris, ch, pl) + '<p class="charge-chiffres">Pris ' + pris + " min · repère " + ch + " · plafond " + pl + "</p>";
    if (avecTenu) {
      var tenu = 0, rel = 0;
      Object.keys(S().semaine.occ).forEach(function (pid) {
        if (S().postes[pid].titulaire !== m) return;
        var c = E.compteSemaine(S(), pid), d = D.POSTE[S().postes[pid].modele].duree;
        tenu += d * c.tenu; rel += d * c.releve;
      });
      h += '<p class="charge-chiffres charge-chiffres--tenu">tenu ' + tenu + " min · relève " + rel + " min</p>";
    }
    return h + "</div>";
  }

  // ====================================================================
  // La Maison
  // ====================================================================
  function lignesPresence() {
    var d = S().date, l = [];
    Object.keys(S().membres).forEach(function (m) {
      var mb = S().membres[m], pr = E.presence(S(), m, d), chez = (mb.presence || {}).chez || "ailleurs";
      if (mb.role === "passage") { if (pr.type === "present") l.push(P(m) + " est là aujourd'hui."); return; }
      if (pr.type === "depart") l.push(P(m) + " part chez " + chez + " à " + heure(pr.heure) + ".");
      if (pr.type === "absent") l.push(P(m) + " est chez " + chez + ".");
      if (pr.type === "retour") l.push(P(m) + " rentre à " + heure(pr.heure) + ".");
    });
    return l;
  }
  function phraseCharpente(ch) {
    var seul = D.PORTEURS.filter(function (b) { return ch.porteurs[b].length > 0 && ch.porteurs[b].length < ch.seuil; });
    var vide = D.PORTEURS.filter(function (b) { return ch.porteurs[b].length === 0; });
    var parts = [];
    if (ch.seuil === 2) {
      var qui = {};
      seul.forEach(function (b) { qui[ch.porteurs[b][0]] = 1; });
      var noms = Object.keys(qui);
      if (seul.length) {
        parts.push(nb(seul.length) + " brevet" + (seul.length > 1 ? "s reposent" : " repose") + " " +
          (ch.n === 0 && noms.length === 1 ? "sur " + P(noms[0]) + " " + A.accord(noms[0], "seul", "seule") : "encore sur une seule épaule"));
      }
    } else {
      for (var k = ch.seuil - 1; k >= 1; k--) {
        var l = seul.filter(function (b) { return ch.porteurs[b].length === k; });
        if (l.length) parts.push(nb(l.length) + (parts.length ? "" : " brevet" + (l.length > 1 ? "s reposent" : " repose")) + " sur " + (k === 1 ? "une seule épaule" : nb(k) + " épaules"));
      }
    }
    if (vide.length) parts.push(nb(vide.length) + (parts.length ? "" : " brevet" + (vide.length > 1 ? "s ne reposent" : " ne repose")) + " sur personne");
    return parts.length ? A.maj(parts.join(", ")) + "." : "Les seize brevets porteurs tiennent.";
  }
  function blocCharpente() {
    var ch = E.charpente(S());
    return '<section class="bloc bloc--charpente" aria-label="La Charpente">' +
      '<div class="charpente-cadre">' + X.charpente(S()) + "</div>" +
      '<div class="charpente-pied"><p class="charpente-compte"><strong>' + ch.n + "</strong> sur 16</p>" +
      '<p class="charpente-devise">Rien ne repose sur un seul.</p></div>' +
      '<p class="charpente-detail">' + esc(phraseCharpente(ch)) + "</p>" +
      '<p class="charpente-legende"><span class="lg-item"><span class="lg lg--tenu"></span>tient sur ' + nb(ch.seuil) + " épaules</span> " +
      '<span class="lg-item"><span class="lg lg--partiel"></span>sur ' + (ch.seuil === 2 ? "une seule" : "moins de " + nb(ch.seuil)) +
      '</span> <span class="lg-item"><span class="lg lg--vide"></span>sur personne</span> ' +
      '<span class="charpente-rangs">En haut, Compagnon ; en bas, Apprenti.</span></p></section>';
  }
  function plaque(pid, etatOcc) {
    var p = S().postes[pid], dbl = E.doublurePar(S(), pid), rel = S().semaine.releves[pid + "|" + S().date];
    var sous = esc(P(p.titulaire)) + (dbl ? ", en doublure avec " + esc(P(dbl)) : "");
    var actes = "";
    if (etatOcc === "a_tenir") {
      actes = A.bouton("Tenu", "poste-tenir", { poste: pid }, { cls: "btn--plaque btn--plein" }) +
        A.bouton("En attente", "poste-attente", { poste: pid }, { cls: "btn--plaque" });
    } else if (etatOcc === "en_attente") {
      actes = A.bouton("Tenu", "poste-tenir", { poste: pid }, { cls: "btn--plaque" }) +
        (ui.acteur !== p.titulaire ? A.bouton("Je prends la relève", "poste-releve", { poste: pid }, { cls: "btn--plaque btn--plein" }) : "");
    } else if (etatOcc === "tenu") {
      actes = '<span class="plaque-etat">' + X.icone("coche", 22) + " Tenu</span>";
    } else if (etatOcc === "releve") {
      actes = '<span class="plaque-etat">' + (rel ? X.poincon(S(), rel, { taille: 26 }) + " Relève " + esc(dePrenom(rel)) : "Relève") + "</span>";
    }
    return '<div class="plaque plaque--' + etatOcc + '">' +
      '<button type="button" class="plaque-face" data-a="feuille" data-type="plaque" data-poste="' + pid + '" aria-label="' +
      esc(A.nomDuPoste(pid, "nom") + ", " + P(p.titulaire)) + '">' +
      '<span class="plaque-trou" aria-hidden="true"></span>' + X.picto(metierDuPoste(p.modele), 24) +
      '<span class="plaque-texte"><span class="plaque-nom">' + esc(A.nomDuPoste(pid, "plaque")) + '</span><span class="plaque-sous">' + sous + "</span></span>" +
      X.poincon(S(), p.titulaire, { taille: 30 }) + "</button>" +
      '<div class="plaque-actes">' + actes + "</div></div>";
  }
  function dePrenom(m) { var p = P(m); return (/^[AEÉÈIOUYaeéèiouy]/.test(p) ? "d'" : "de ") + p; }
  function blocPostesDuJour() {
    var d = S().date, occ = S().semaine.occ, parEtat = { a_tenir: [], tenu: [], en_attente: [] }, n = 0;
    Object.keys(occ).forEach(function (pid) {
      var o = occ[pid][d];
      if (!o) return;
      n++;
      parEtat[o === "releve" ? "en_attente" : o].push(plaque(pid, o));
    });
    var tete = "", aTenir = Object.keys(occ).filter(function (pid) { return occ[pid][d] === "a_tenir"; });
    if (aTenir.length) {
      var p0 = S().postes[aTenir[0]], mom = D.POSTE[p0.modele].moment;
      var quand = mom === "soir" ? "Ce soir" : mom === "apres_ecole" ? "Après l'école" : mom === "matin" ? "Ce matin" : "Aujourd'hui";
      tete = quand + ", " + A.nomDuPoste(aTenir[0], "court") + " compte" + (/^les /.test(A.nomDuPoste(aTenir[0], "court")) ? "nt" : "") + " sur " + P(p0.titulaire) + ".";
    }
    var h = '<section class="bloc bloc--postes"><h3 class="bloc-titre">Les postes du jour</h3>';
    if (tete) h += '<p class="postes-tete">' + esc(tete) + "</p>";
    if (!n) {
      var absents = E.enfants(S()).filter(function (m) { return E.presence(S(), m, d).type !== "present"; });
      var titulaires = absents.filter(function (m) {
        return Object.keys(S().postes).some(function (pid) { var p = S().postes[pid]; return p.titulaire === m && p.statut === "tableau"; });
      });
      if (d < S().reglages.semaine1) h += '<p class="vide">Les plaques arrivent lundi.</p>';
      else if (titulaires.length && E.presence(S(), titulaires[0], d).type !== "depart") {
        var chez = S().membres[titulaires[0]].presence.chez || "ailleurs";
        h += '<p class="vide">' + esc(P(titulaires[0])) + " est chez " + esc(chez) + " : ses postes ne sont pas dus.</p>";
      } else h += '<p class="vide">Aucun poste aujourd\'hui.</p>';
    } else {
      h += '<div class="liege">';
      [["a_tenir", "À tenir"], ["tenu", "Tenu"], ["en_attente", "En attente"]].forEach(function (c) {
        h += '<div class="liege-colonne liege-colonne--' + c[0] + (parEtat[c[0]].length ? "" : " liege-colonne--vide") + '"><h4 class="liege-titre">' + c[1] + "</h4>" +
          (parEtat[c[0]].join("") || '<p class="liege-rien">—</p>') + "</div>";
      });
      h += "</div>";
      var dep = E.enfants(S()).filter(function (m) { return E.presence(S(), m, d).type === "depart"; });
      if (dep.length) h += '<p class="postes-note">' + esc(P(dep[0])) + " part à " + heure(E.presence(S(), dep[0], d).heure) + " : aucun poste du soir ne lui est compté.</p>";
    }
    var dimanche = E.plus(E.lundiDe(d), 6), aVenir = Object.keys(S().postes).filter(function (pid) {
      var p = S().postes[pid];
      return p.statut === "tableau" && E.debutPlaque(p) > dimanche;
    });
    if (aVenir.length) h += '<p class="postes-note">À partir de lundi : ' + esc(A.liste(aVenir.map(nomUsage))) + ".</p>";
    return h + "</section>";
  }
  function blocAConstater() {
    var cartes = [];
    S().demandes.forEach(function (dm) {
      if (dm.temoin !== ui.acteur) return;
      cartes.push('<div class="constat"><p>Tu es témoin ' + esc(dePrenom(dm.membre)) + " : " + esc(min1(dm.ouvrage)) + ", " + esc(A.jour(dm.prevu_le)) + ".</p>" +
        A.bouton("Attester", "feuille", { type: "attestation", membre: dm.membre, brevet: dm.brevet }, { cls: "btn--plein", navigation: true }) + "</div>");
    });
    Object.keys(S().gestes).forEach(function (m) {
      Object.keys(S().gestes[m]).forEach(function (g) {
        (S().gestes[m][g].recits || []).forEach(function (r) {
          if (r.confirme || r.confirme_par !== ui.acteur) return;
          cartes.push('<div class="constat"><p>' + esc(P(m)) + " raconte : « " + esc(r.texte) + ' » C\'est ce qui s\'est passé ?</p><p class="constat-geste">' +
            esc(A.maj(D.GESTE[g].libelle)) + "</p>" + A.bouton("Oui, c'est ça", "recit-confirmer", { membre: m, geste: g }, { cls: "btn--plein" }) + "</div>");
        });
      });
    });
    if (!cartes.length) return "";
    return '<section class="bloc bloc--constater"><h3 class="bloc-titre">À constater</h3>' + cartes.join("") + "</section>";
  }
  function blocSemaine() {
    if (E.etape(S()) >= 2) return "";
    var lundi = E.lundiDe(A.refDate()), h = '<section class="bloc bloc--semaine"><h3 class="bloc-titre">La semaine</h3>';
    E.ordreDuChoix(S()).forEach(function (m) { h += jaugeEnfant(m, lundi, true); });
    E.adultes(S()).forEach(function (a) {
      h += '<p class="charge-adulte">' + X.poincon(S(), a, { taille: 28 }) + "<span>" + esc(P(a)) + " : " + E.heuresMinutes(E.chargeAdulte(S(), a, A.refDate())) + " cette semaine.</span></p>";
    });
    return h + '<p class="bloc-lien">' + A.lien("Voir les postes sur la carte", "aller", { ecran: "carte", carte: "postes" }) + "</p></section>";
  }
  function blocUsages() {
    if (E.etape(S()) >= 2) return "";
    var us = Object.keys(S().postes).filter(function (pid) { return S().postes[pid].statut === "usage"; });
    if (!us.length) return "";
    var parTit = {};
    us.forEach(function (pid) { (parTit[S().postes[pid].titulaire] = parTit[S().postes[pid].titulaire] || []).push(nomUsage(pid)); });
    var resume = Object.keys(parTit).map(function (m) { return parTit[m].join(", ") + " (" + P(m) + ")"; }).join(" ; ");
    return '<section class="bloc bloc--usages"><details' + A.ouvert("usages", false) + "><summary>Usages de la maison : " + esc(resume) + ".</summary>" +
      '<ul class="usages">' + us.map(function (pid) {
        var p = S().postes[pid];
        return "<li>" + X.picto(metierDuPoste(p.modele), 20) + "<span>" + esc(A.maj(nomUsage(pid))) + ", " + esc(joursDits(p.jours)) +
          (p.usage_le ? " — usage depuis le " + E.jourMois(p.usage_le) : "") + (E.enDoublure(S(), pid) ? ", en doublure" : "") + ".</span></li>";
      }).join("") + '</ul><p class="note">Un usage n\'a plus de plaque et ne se coche plus. Il reste dans la charge.</p></details></section>';
  }
  function blocSaison() {
    var s = S().saison, h = '<section class="bloc bloc--saison"><button type="button" class="saison" data-a="aller" data-ecran="livre">' +
      '<span class="saison-texte">Saison ' + s.n + " — objectif : " + s.objectif + " sur 16. Ouvrage commun : " + esc(nomOuvrage(s.ouvrage)) + "." +
      (s.realise ? " Fait le " + esc(A.jour(s.realise)) + "." : "") +
      (s.vise ? " Visée : " + esc(s.vise.map(function (b) { return D.METIER[b.slice(0, 3)].nom + " " + D.NIVEAUX[b.slice(4)].nom; }).join(", ")) + " sur " + nb(E.charpente(S()).seuil) + " épaules." : "") +
      "</span>" + X.icone("chevron", 20) + "</button></section>";
    return h;
  }
  function attenteEtabli() {
    var o = E.ordreDuJour(S()), l = [];
    function un(n, sing, plur) { if (n) l.push(n === 1 ? sing : plur); }
    un(o.remises.length + o.passeurs.length, "une clé à remettre", "des clés à remettre");
    un(o.mercis, "un merci à lire", "des mercis à lire");
    un(o.usages.length, "un usage à constater", "des usages à constater");
    un(o.reprises.length, "une clé à revoir", "des clés à revoir");
    un(o.a_changer.length, "un poste à changer", "des postes à changer");
    un(S().etablis.pas_tenu.length, "un « pas tenu » à dire", "des « pas tenu » à dire");
    return l.length ? "À l'Établi : " + l.join(", ") + "." : "";
  }
  function blocEtabli() {
    var d = S().date, pr = E.prochainEtabli(S()), h = '<section class="bloc bloc--etabli">', att = attenteEtabli();
    var court = S().reglages.etabli_court || "";
    if (S().etablis.ouvert) {
      h += A.bouton(X.icone("etabli", 22) + "<span>L'Établi est ouvert : y revenir.</span>", "aller", { ecran: "etabli" }, { cls: "btn--etabli", navigation: true });
    } else if (d < S().reglages.semaine1) {
      h += '<p class="etabli-prochain">Premier Établi : ' + esc(A.jour(pr)) + (court ? ", " + esc(court) : "") + ".</p>";
    } else if (pr === d) {
      h += A.bouton(X.icone("etabli", 22) + "<span>L'Établi, c'est ce soir : " + esc(court) + ".</span>", "ouvrir-etabli", {}, { cls: "btn--etabli", navigation: true });
    } else {
      var lundi = E.lundiDe(d), cetteSemaine = E.etabliDuLaSemaine(S(), lundi) || E.etape(S()) <= 2;
      if (E.etabliTenuLaSemaine(S(), lundi)) h += '<p class="etabli-prochain">Établi tenu ' + esc(A.jour(S().etablis.dernier)) + ". Prochain : " + esc(A.jour(pr)) + ".</p>";
      else h += '<p class="etabli-prochain">Prochain Établi : ' + esc(A.jour(pr)) + ".</p>";
      if (cetteSemaine) h += '<p class="bloc-lien">' + A.lien("Tenir l'Établi aujourd'hui", "ouvrir-etabli") + "</p>";
    }
    if (att) h += '<p class="etabli-attente">' + esc(att) + "</p>";
    return h + "</section>";
  }
  function pageSommeil() {
    var pr = E.prochainEtabli(S()), revues = E.enfants(S()).map(function (m) {
      var a = E.age(S(), m) + 1;
      return P(m) + ", " + a + " ans le " + E.jourMois(E.anniversaire(S(), m, a), true);
    });
    return '<div class="sommeil">' + '<p class="sommeil-marque">' + X.icone("lune", 28) + "</p>" +
      '<h2 class="sommeil-titre">La maison tourne sans l\'app.</h2>' + blocCharpente() +
      '<ul class="sommeil-liste"><li>Prochain Établi : ' + esc(pr ? A.jour(pr) : "—") + ", sans téléphone.</li>" +
      "<li>Revue des seuils : " + esc(revues.join(" ; ")) + ".</li></ul>" +
      '<div class="sommeil-actes">' + A.bouton("Le Livre de la maison", "aller", { ecran: "livre", feuillet: "1" }, { cls: "btn--plein", navigation: true }) +
      A.bouton("Rouvrir pour une envie nouvelle", "reveiller", {}, { cls: "" }) + "</div></div>";
  }
  function maison() {
    if (S().sommeil) return pageSommeil();
    var d = S().date, avant = d < S().reglages.semaine1, h = '<div class="maison">';
    h += '<section class="bloc bloc--jour"><h2 class="jour-titre">' + esc(A.maj(A.jour(d))) +
      (avant ? "" : ' <span class="jour-semaine">semaine ' + E.numeroSemaine(S()) + "</span>") + "</h2>";
    if (avant) h += '<p class="jour-presence">L\'installation est faite. Les postes commencent lundi.</p>';
    lignesPresence().forEach(function (l) { h += '<p class="jour-presence">' + esc(l) + "</p>"; });
    h += "</section>";
    h += '<div class="maison-colonnes"><div class="maison-gauche">' + blocCharpente() + blocSaison() + "</div>" +
      '<div class="maison-droite">' + blocAConstater() + blocPostesDuJour() + blocEtabli() + blocSemaine() + blocUsages() + "</div></div>";
    h += '<p class="pied">' + A.lien("Ce qui ne se gagne pas", "aller", { ecran: "trousseau", de: E.duFoyer(S()).indexOf(ui.acteur) >= 0 ? ui.acteur : undefined }) + "</p>";
    return h + "</div>";
  }

  // ====================================================================
  // Mon carnet
  // ====================================================================
  function blocReconnu(m) {
    if (E.etape(S()) !== 0) return "";
    var mb = S().membres[m], gg = S().gestes[m] || {};
    var bj0 = S().brevets.filter(function (b) { return b.membre === m && b.voie === "j0"; });
    var gj0 = Object.keys(gg).filter(function (g) { return gg[g].origine === "j0"; });
    if (!gj0.length) return "";
    var phrase, contenu = "";
    if (bj0.length) {
      var np = S().brevets.filter(function (b) { return b.membre === m && b.brevet.slice(-1) === "P"; }).length;
      phrase = A.maj(nb(bj0.length)) + " brevet" + (bj0.length > 1 ? "s reconnus" : " reconnu") + " : ce que tu fais déjà " + A.accord(m, "seul", "seule") + ". " +
        A.accord(m, "Passeur", "Passeuse") + " : " + nb(np) + ".";
      contenu = '<ul class="reconnu-liste">' + bj0.map(function (b) { return "<li>" + X.picto(b.brevet.slice(0, 3), 18) + esc(A.maj(A.nomBrevetCourt(b.brevet))) + "</li>"; }).join("") + "</ul>";
      var hors = gj0.filter(function (g) { return !E.detient(S(), m, D.GESTE[g].brevet) && gg[g].q >= 3; });
      if (hors.length) contenu += '<p class="note">Et, sans brevet complet : ' + esc(hors.map(function (g) { return D.GESTE[g].libelle; }).join(" ; ")) + ".</p>";
    } else {
      var sus = gj0.filter(function (g) { return gg[g].q >= 3; });
      var liste = sus.length ? sus : gj0;
      phrase = A.maj(nb(liste.length)) + " geste" + (liste.length > 1 ? "s" : "") + (sus.length ? " reconnu" + (liste.length > 1 ? "s" : "") : " déjà fait" + (liste.length > 1 ? "s" : "") + " avec quelqu'un") + ". Rien n'est retiré.";
      contenu = '<ul class="reconnu-liste">' + liste.map(function (g) { return "<li>" + X.quart(gg[g].q, 18) + esc(A.maj(D.GESTE[g].libelle)) + "</li>"; }).join("") + "</ul>";
    }
    return '<section class="bloc bloc--reconnu"><details' + A.ouvert("reconnu-" + m, false) + '><summary><span class="reconnu-titre">Reconnu à l\'installation</span>' +
      esc(phrase) + "</summary>" + contenu + (mb.role === "adulte" ? '<p class="note">Un brevet de Passeur ne se reconnaît pas : il vient quand deux gestes ont été transmis.</p>' : "") + "</details></section>";
  }
  function blocPlis(m) {
    var pl = S().plis[m] || {}, enCours = Object.keys(pl).filter(function (p) { return pl[p].etat === "en_cours"; });
    var deCote = Object.keys(pl).filter(function (p) { return pl[p].etat === "de_cote"; });
    var h = '<section class="bloc bloc--plis"><h3 class="bloc-titre">Mes plis</h3>';
    if (!enCours.length) h += '<p class="vide">Aucun pli en cours. Tu peux en prendre un, ou pas.</p>';
    enCours.forEach(function (p) {
      var code = E.pliCochable(S(), m, p), mod = D.PLI[p];
      var pourquoi = code === "deja_coche" ? "Coché aujourd'hui." : code ? "Pas prévu aujourd'hui." : null;
      h += '<div class="pli"><div class="pli-tete"><span class="pli-nom">' + esc(mod.nom) + "</span>" +
        '<span class="pli-compte">' + pl[p].n + " sur " + S().reglages.seuil_pli + "</span></div>" +
        '<div class="pli-ligne">' + X.grillePli(pl[p].n, S().reglages.seuil_pli) +
        (pourquoi ? '<span class="pli-etat' + (code === "deja_coche" ? " pli-etat--coche" : "") + '">' + pourquoi + "</span>"
          : A.bouton("Fait aujourd'hui", "pli-cocher", { membre: m, pli: p }, { cls: "btn--ligne" })) + "</div>" +
        '<p class="pli-quand"><span>' + esc(A.maj(D.MOMENTS[mod.moment].nom)) + ", " + esc(joursDits(pl[p].jours)) + ".</span>" +
        A.lien("Mettre de côté", "pli-de-cote", { membre: m, pli: p }, "lien--discret") + "</p></div>";
    });
    deCote.forEach(function (p) {
      h += '<p class="pli-cote">De côté : ' + esc(D.PLI[p].nom) + ", " + pl[p].n + " sur " + S().reglages.seuil_pli + ". " +
        A.lien("Reprendre", "pli-choisir", { membre: m, modele: p }) + "</p>";
    });
    h += '<p class="bloc-lien">' + A.lien("Prendre un pli", "feuille", { type: "plis", membre: m }) + "</p>";
    return h + "</section>";
  }
  function blocGestes(m) {
    var gg = S().gestes[m] || {}, enCours = Object.keys(gg).sort().filter(function (g) { return gg[g].q === 1 || gg[g].q === 2; });
    var h = '<section class="bloc bloc--gestes"><h3 class="bloc-titre">Mes gestes en cours</h3>';
    if (!enCours.length) h += '<p class="vide">Aucun geste en cours. La carte montre tout ce qui s\'apprend ici.</p>';
    else h += '<div class="gestes">' + enCours.map(function (g) { return ligneGeste(m, g); }).join("") + "</div>";
    var moments = S().moments.filter(function (x) { return x.date >= S().date && (x.apprenti === m || x.passeur === m); })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    if (moments.length) {
      h += '<ul class="moments">' + moments.map(function (x) {
        var autre = x.apprenti === m ? "avec " + P(x.passeur) : "tu montres à " + P(x.apprenti);
        return "<li>" + X.icone("calendrier", 18) + "<span>" + esc(A.maj(A.jour(x.date))) + " : " + esc(D.GESTE[x.geste].libelle) + ", " + esc(autre) +
          (x.occasion ? " (occasion)" : "") + ".</span></li>";
      }).join("") + "</ul>";
    }
    var envies = S().envies.filter(function (x) { return x.membre === m || x.passeur === m; });
    if (envies.length) {
      h += '<ul class="moments">' + envies.map(function (x) {
        return "<li>" + X.icone("plume", 18) + "<span>" + (x.membre === m ? "Tu veux apprendre : " + esc(D.GESTE[x.geste].libelle) + (x.passeur ? ", avec " + esc(P(x.passeur)) : "")
          : esc(P(x.membre)) + " te demande : « Tu me montres ? » — " + esc(D.GESTE[x.geste].libelle)) + ".</span></li>";
      }).join("") + "</ul>";
    }
    h += '<p class="bloc-lien">' + A.lien("Ajouter un geste", "aller", { ecran: "carte", carte: "metiers" }) +
      A.lien("Occasion", "feuille", { type: "occasion", membre: m }) + "</p>";
    return h + "</section>";
  }
  function blocPret(m) {
    var h = "", dm = S().demandes.filter(function (x) { return x.membre === m; })[0];
    if (dm) {
      h += '<div class="pret pret--demande"><p>Chef-d\'œuvre prévu ' + esc(A.jour(dm.prevu_le)) + " : " + esc(min1(dm.ouvrage)) + ". Témoin : " + esc(P(dm.temoin)) + ".</p>" +
        '<p class="note">Un ouvrage réel, un jour ordinaire. Le témoin sera dans les parages, occupé à autre chose.</p></div>';
    }
    E.pretsDe(S(), m).forEach(function (b) {
      if (dm && dm.brevet === b) return;
      if (D.BREVET[b].niveau === "P" && S().membres[m].role === "adulte") {
        h += '<div class="pret"><p>Deux gestes transmis : le brevet de ' + esc(A.titrePasseur(m, b)) + " te sera remis à l'Établi, sans chef-d'œuvre.</p></div>";
      } else {
        h += A.bouton("Je me sens " + A.accord(m, "prêt", "prête") + " — " + esc(A.nomBrevetCourt(b)), "feuille", { type: "demande", membre: m, brevet: b }, { cls: "btn--pret", navigation: true });
      }
    });
    if (!h) return "";
    return '<section class="bloc bloc--pret">' + h + "</section>";
  }
  function blocSais(m) {
    var gg = S().gestes[m] || {}, h = "";
    D.METIERS.forEach(function (met) {
      var l = Object.keys(gg).sort().filter(function (g) { return g.slice(0, 3) === met.id && gg[g].q >= 3; });
      if (!l.length) return;
      var tenus = ["A", "C", "P"].filter(function (n) { return E.detient(S(), m, met.id + "-" + n); });
      h += '<details class="sais"' + A.ouvert("sais-" + m + "-" + met.id, false) + "><summary>" + X.picto(met.id, 20) + '<span class="sais-nom">' + esc(A.maj(met.nom)) +
        (tenus.length ? '<span class="sais-niveaux">' + tenus.map(function (n) { return '<span class="niveau niveau--' + n + '">' + D.NIVEAUX[n].nom + "</span>"; }).join("") + "</span>" : "") + "</span>" +
        '<span class="sais-pastilles" aria-hidden="true">' + l.map(function (g) { return X.quart(gg[g].q, 14); }).join("") + "</span></summary>" +
        tenus.map(function (n) {
          var x = E.brevetDe(S(), m, met.id + "-" + n);
          if (!x.phrase) return "";
          return '<p class="sais-phrase"><span class="niveau niveau--' + n + '">' + D.NIVEAUX[n].nom + "</span> “" + esc(x.phrase) + "”<span> — " + esc(P(x.temoin)) + ", " + E.jourMois(x.acquis_le) + "</span></p>";
        }).join("") +
        '<div class="gestes">' + l.map(function (g) {
          var aDemander = !gg[g].montre_par && (gg[g].avec || []).length && gg[g].origine !== "j0";
          return ligneGeste(m, g, { metier: false }) + (aDemander ? '<p class="sais-qui">' + A.lien("Qui t'a montré ?", "feuille", { type: "qui", membre: m, geste: g }) + "</p>" : "");
        }).join("") + "</div></details>";
    });
    if (!h) return "";
    return '<section class="bloc bloc--sais"><h3 class="bloc-titre">Ce que je sais</h3>' + h + "</section>";
  }
  function blocPlisPris(m) {
    var pl = S().plis[m] || {}, pris = Object.keys(pl).filter(function (p) { return pl[p].etat === "pris"; });
    if (!pris.length) return "";
    return '<section class="bloc bloc--plis-pris"><details' + A.ouvert("plis-pris-" + m, false) + "><summary>Plis pris</summary><ul class=\"plis-pris\">" +
      pris.map(function (p) { return "<li>" + esc(D.PLI[p].nom) + " — pris le " + E.jourMois(pl[p].pris_le) + ".</li>"; }).join("") + "</ul></details></section>";
  }
  function blocPostesAdulte(m) {
    var ch = E.chargeAdulte(S(), m, A.refDate()), inv = (D.FAMILLES[st.famille].charges || {})[m] || [];
    var h = '<section class="bloc bloc--adulte"><h3 class="bloc-titre">Mes postes</h3><p>Tes postes sont réputés tenus : ' + E.heuresMinutes(ch) + " cette semaine.</p>";
    var pt = S().etablis.pas_tenu.filter(function (x) { return x.membre === m; });
    if (pt.length) h += '<ul class="pas-tenu">' + pt.map(function (x) { return "<li>« " + esc(x.texte) + " » <span>à dire à l'Établi</span></li>"; }).join("") + "</ul>";
    h += '<p class="bloc-lien">' + A.lien("Je n'ai pas tenu…", "feuille", { type: "pas-tenu", membre: m }) + "</p>";
    if (inv.length) {
      h += "<details" + A.ouvert("inventaire-" + m, false) + "><summary>Ce que compte cette charge</summary><table class=\"inventaire\"><tbody>" +
        inv.map(function (x) { return "<tr><th scope=\"row\">" + esc(x.nom) + (x.sort ? "<small>en sort quand un enfant le tient sans doublure — " + esc(x.sort) + "</small>" : "") + "</th><td>" + x.min + " min</td></tr>"; }).join("") +
        '<tr class="inventaire-total"><th scope="row">Total listé à l\'installation</th><td>' + E.heuresMinutes(S().membres[m].base_min) + "</td></tr></tbody></table>" +
        '<p class="note">Un poste en doublure compte pour l\'enfant et n\'allège pas l\'adulte qui l\'accompagne.</p></details>';
    }
    return h + "</section>";
  }
  function carnet() {
    var m = ui.acteur, mb = S().membres[m], h = '<div class="carnet">';
    h += '<header class="carnet-tete">' + X.poincon(S(), m, { taille: 56 }) + '<div><h2 class="carnet-nom">' + esc(mb.prenom) +
      ' <span class="carnet-age">' + E.age(S(), m) + " ans</span></h2>";
    if (mb.role === "enfant" && mb.metier_election) h += '<p class="carnet-ligne">Métier d\'élection : ' + esc(D.METIER[mb.metier_election].nom) + ".</p>";
    if (mb.role === "adulte" && mb.chantiers) h += '<p class="carnet-ligne">Chantier' + (mb.chantiers.length > 1 ? "s" : "") + " : " + esc(A.liste(mb.chantiers.map(function (c) { return D.METIER[c].nom; }))) + ".</p>";
    if (mb.role === "passage") h += '<p class="carnet-ligne">Adulte de passage : son carnet garde ce qu\'elle a montré et ce qu\'elle apprend.</p>';
    h += "</div></header>";
    if (mb.support === "papier") {
      h += '<p class="carnet-papier">Carnet de papier, reporté à l\'Établi.</p>' +
        A.simule("le carnet de papier et ses gommettes : ici, on saisit directement à la place de " + esc(mb.prenom) + ".");
    }
    if (ui.pasEncore && ui.pasEncore.membre === m) {
      ui.pasEncore.vu = true;
      h += '<p class="annonce annonce--pas-encore">Pas encore. Il manque : ' + esc(sansPoint(ui.pasEncore.manque)) + ". Tu recommences quand tu veux.</p>";
    }
    ui.annonces.filter(function (a) { return a.passeur === m; }).forEach(function (a) {
      h += '<p class="annonce">' + X.quart(4, 22) + "<span>" + esc(P(a.apprenti)) + " dit que c'est toi qui lui as montré : quatrième quart. <em>" + esc(A.maj(D.GESTE[a.geste].libelle)) + ".</em></span></p>";
    });
    if (mb.role === "adulte" && !E.chantierOuvert(S(), m)) {
      h += '<p class="carnet-chantier">Aucun geste en cours dans tes chantiers. Qui peut te montrer ?</p>';
    }
    h += blocReconnu(m);
    if (mb.role !== "passage") h += blocPlis(m);
    h += blocGestes(m) + blocPret(m) + blocSais(m);
    if (mb.role !== "passage") h += blocPlisPris(m);
    if (mb.role === "adulte") h += blocPostesAdulte(m);
    return h + "</div>";
  }

  // ====================================================================
  // La carte
  // ====================================================================
  function etatBrevetPour(m, b) {
    var x = E.brevetDe(S(), m, b), def = D.BREVET[b];
    if (x) {
      if (x.voie === "j0") return '<p class="brevet-etat brevet-etat--acquis">Reconnu à l\'installation, le ' + E.jourMois(x.acquis_le) + ".</p>";
      if (x.voie === "transmission") {
        return '<p class="brevet-etat brevet-etat--acquis">Remis le ' + E.jourMois(x.remis_le || x.acquis_le) + ", sans chef-d'œuvre : deux gestes transmis." +
          (x.phrase ? " “" + esc(x.phrase) + "”" + (x.temoin ? " — " + esc(P(x.temoin)) : "") : "") + "</p>";
      }
      return '<p class="brevet-etat brevet-etat--acquis">Acquis le ' + E.jourMois(x.acquis_le) + ". Témoin : " + esc(P(x.temoin)) + ". “" + esc(x.phrase) + "”" +
        (x.remis_le ? "" : " La clé sera remise à l'Établi.") + "</p>";
    }
    if (!E.ageOuvert(S(), m, b)) return '<p class="brevet-etat brevet-etat--age">Dès ' + E.seuilBrevet(S(), b) + " ans. Ce n'est pas toi, c'est le calendrier.</p>";
    var dm = S().demandes.filter(function (d) { return d.membre === m && d.brevet === b; })[0];
    if (dm) return '<p class="brevet-etat">Chef-d\'œuvre prévu ' + esc(A.jour(dm.prevu_le)) + ". Témoin : " + esc(P(dm.temoin)) + ".</p>";
    if (S().membres[m].role === "passage") return "";
    if (E.pret(S(), m, b)) {
      if (def.niveau === "P" && S().membres[m].role === "adulte") return '<p class="brevet-etat">Deux gestes transmis : il te sera remis à l\'Établi.</p>';
      return '<p class="brevet-actes">' + A.bouton("Je me sens " + A.accord(m, "prêt", "prête"), "feuille", { type: "demande", membre: m, brevet: b }, { cls: "btn--pret", navigation: true }) + "</p>";
    }
    if (E.ouvragePossible(S(), m, b) && def.attestation.indexOf("ouvrage") >= 0) {
      return '<p class="brevet-actes">' + A.lien("Demander le chef-d'œuvre sans le carnet", "feuille", { type: "demande", membre: m, brevet: b, voie: "ouvrage" }) + "</p>";
    }
    var p = E.precedent(b);
    if (p && !E.detient(S(), m, p)) return '<p class="brevet-etat">Après le ' + esc(E.nomBrevet(p)) + ".</p>";
    return "";
  }
  function blocBrevet(m, b) {
    var def = D.BREVET[b], niv = D.NIVEAUX[def.niveau], cles = D.CLES.filter(function (c) { return c.brevet === b; });
    var h = '<article class="brevet brevet--' + def.niveau + (ui.brevet === b ? " brevet--vise" : "") + '" id="brevet-' + b + '">' +
      '<header class="brevet-tete"><span class="niveau niveau--' + def.niveau + '">' + niv.nom + "</span>" +
      '<span class="brevet-seuil">dès ' + E.seuilBrevet(S(), b) + " ans : " + esc(def.raison) + "</span></header>";
    if (def.adulte) h += '<p class="brevet-adulte">' + X.TRIANGLE + " témoin adulte</p>";
    h += etatBrevetPour(m, b);
    h += '<div class="gestes">' + E.gestesDuBrevet(b).map(function (g) { return ligneGeste(m, g, { metier: false, montreurs: true }); }).join("") + "</div>";
    h += '<dl class="brevet-fiche"><dt>Chef-d\'œuvre</dt><dd>' + esc(A.maj(def.chef_oeuvre)) +
      (def.duree ? " (" + def.duree + " jours)" : "") + (def.attestation === "recits" ? ", sans mise en scène" : "") + ".</dd>";
    cles.forEach(function (c) {
      h += '<dt class="brevet-cle">' + X.cle("active", def.niveau, 34) + "La clé " + esc(c.nom) + (c.age ? ", à " + c.age + " ans" : "") + "</dt>" +
        "<dd>" + esc(A.maj(c.droit)) + ".<br><span class=\"tenue\">Tenue : " + esc(c.tenue) + ".</span></dd>";
    });
    return h + "</dl></article>";
  }
  function metierOuvert(m, id) {
    var met = D.METIER[id], h = '<div class="metier-corps">';
    ["A", "C", "P"].forEach(function (n) { h += blocBrevet(m, id + "-" + n); });
    if (id === "ECR") {
      h += "<details class=\"contrat\"" + A.ouvert("contrat", false) + "><summary>Le contrat d'écran de la maison</summary><dl>" +
        D.CONTRAT_ECRAN.map(function (c) { return "<dt>" + esc(c.article) + "</dt><dd>" + esc(A.maj(c.valeur)) + ".</dd>"; }).join("") +
        '</dl><p class="note">Lecture seule dans ce démonstrateur. Il vaut pour les adultes.</p></details>';
    }
    return h + "</div>";
  }
  function carteMetiers(m) {
    var h = '<p class="carte-intro">La même carte pour tous : ce qui s\'apprend, à quel âge, pourquoi, et ce que cela ouvre. Les pastilles sont celles ' + esc(dePrenom(m)) + ".</p>";
    h += '<div class="metiers' + (ui.metier ? " metiers--ouvert" : "") + '"><div class="metiers-liste">';
    D.METIERS.forEach(function (met) {
      var ouvert = ui.metier === met.id, gg = [];
      ["A", "C", "P"].forEach(function (n) { E.gestesDuBrevet(met.id + "-" + n).forEach(function (g) { gg.push(E.geste(S(), m, g).q); }); });
      h += '<div class="metier' + (ouvert ? " metier--ouvert" : "") + '"><button type="button" class="metier-tete" data-a="metier" data-metier="' + met.id + '" aria-expanded="' + ouvert + '">' +
        X.picto(met.id, 28) + '<span class="metier-nom">' + esc(A.maj(met.nom)) + "</span>" +
        '<span class="metier-pastilles" aria-hidden="true">' + [0, 4, 8].map(function (i) {
          return '<span class="metier-rang">' + gg.slice(i, i + 4).map(function (q) { return X.quart(q, 12); }).join("") + "</span>";
        }).join("") + "</span>" + X.icone("chevron", 18) + "</button>" +
        (ouvert ? '<div class="metier-dedans">' + metierOuvert(m, met.id) + "</div>" : "") + "</div>";
    });
    h += "</div>";
    h += '<div class="metiers-panneau">' + (ui.metier ? '<h3 class="metiers-titre">' + X.picto(ui.metier, 28) + esc(A.maj(D.METIER[ui.metier].nom)) + "</h3>" + metierOuvert(m, ui.metier)
      : '<p class="vide">Choisis un métier pour voir ses trois brevets, leurs gestes et leurs clés.</p>') + "</div></div>";
    return h;
  }
  function cartePostes() {
    var h = '<p class="carte-intro">Les postes se choisissent à l\'Établi, pour la semaine suivante.</p>';
    if (E.etape(S()) < 2 || true) {
      var lundi = E.lundiDe(A.refDate());
      h += '<div class="postes-charges">' + E.ordreDuChoix(S()).map(function (m) { return jaugeEnfant(m, lundi, false); }).join("") + "</div>";
    }
    h += '<div class="postes-cat">';
    D.POSTES.forEach(function (mod) {
      var chez = Object.keys(S().postes).filter(function (pid) { var p = S().postes[pid]; return p.modele === mod.id && p.statut !== "laisse"; });
      var ex = mod.exigence, adulte = ex.brevet && D.BREVET[ex.brevet].adulte;
      h += '<article class="poste-fiche' + (chez.length ? " poste-fiche--maison" : "") + '"><header>' + X.picto(metierDuPoste(mod.id), 24) +
        "<h3>" + esc(mod.nom) + "</h3></header>" +
        '<p class="poste-chiffres">' + mod.duree + " min, " + esc(joursDits(mod.jours)) + " — " + (mod.duree * mod.jours.length) + " min en semaine pleine. Dès " + mod.age_min + " ans.</p>" +
        '<p class="poste-exige">Sans doublure avec ' + esc(exigenceDite(mod.id)) + (adulte ? " " + X.TRIANGLE : "") + ".</p>" +
        '<p class="poste-critere"><span>Fait quand :</span> ' + esc(mod.critere) + ".</p>";
      chez.forEach(function (pid) {
        var p = S().postes[pid], dbl = E.doublurePar(S(), pid);
        h += '<p class="poste-chez">' + X.poincon(S(), p.titulaire, { taille: 26 }) + "<span>" + esc(P(p.titulaire)) + ", " + esc(joursDits(p.jours)) + " — " +
          (p.statut === "usage" ? "usage" : "tableau") + (dbl ? ", en doublure avec " + esc(P(dbl)) : "") +
          (p.depuis > S().date ? ", à partir du " + E.jourMois(p.depuis) : "") + (p.jusqu ? ", jusqu'au " + E.jourMois(p.jusqu) : "") + ".</span></p>";
      });
      h += "</article>";
    });
    return h + "</div>";
  }
  function carte() {
    var m = ui.acteur, h = '<div class="carte"><div class="sous-onglets" role="tablist">' +
      ["metiers", "postes"].map(function (k) {
        return '<button type="button" role="tab" class="sous-onglet' + (ui.carte === k ? " actif" : "") + '" aria-selected="' + (ui.carte === k) + '" data-a="aller" data-ecran="carte" data-carte="' + k + '">' +
          (k === "metiers" ? "Métiers" : "Postes") + "</button>";
      }).join("") + "</div>";
    h += ui.carte === "postes" ? cartePostes() : carteMetiers(m);
    return h + "</div>";
  }

  // ====================================================================
  // Le trousseau
  // ====================================================================
  function rail(m) {
    var etats = ["active", "en_reprise", "a_remettre", "attend_age"], l = [];
    D.CLES.forEach(function (c) {
      var e = E.etatCle(S(), m, c.id);
      if (etats.indexOf(e) >= 0) l.push('<span class="rail-cle rail-cle--' + e + '" title="La clé ' + esc(c.nom) + '"><span class="rail-crochet"></span>' + X.cle(e, D.BREVET[c.brevet].niveau, 64) + "</span>");
    });
    return '<div class="rail' + (l.length ? "" : " rail--vide") + '" aria-hidden="true"><div class="rail-bois"></div><div class="rail-cles">' +
      (l.join("") || '<span class="rail-cle rail-cle--rien"><span class="rail-crochet"></span></span><span class="rail-cle rail-cle--rien"><span class="rail-crochet"></span></span><span class="rail-cle rail-cle--rien"><span class="rail-crochet"></span></span>') + "</div></div>";
  }
  function ficheCle(m, cid, e) {
    var c = D.CLE[cid], niv = D.BREVET[c.brevet].niveau, moi = m === ui.acteur, k = m + "|" + cid, h;
    h = '<article class="cle-fiche cle-fiche--' + e + '">' + '<div class="cle-dessin">' + X.cle(e, niv, 76) + "</div><div class=\"cle-corps\">" +
      '<h4 class="cle-nom">La clé ' + esc(c.nom) + ' <span class="niveau niveau--' + niv + '">' + D.NIVEAUX[niv].nom + "</span></h4>" +
      '<p class="cle-droit">' + esc(A.maj(c.droit)) + ".</p>" + '<p class="tenue">Tenue : ' + esc(c.tenue) + ".</p>";
    if (e === "active") {
      var ob = E.oublisRecents(S(), m, cid);
      if (ob.length) h += '<p class="cle-oublis">Oubli de tenue noté : ' + esc(A.liste(ob.map(function (o) { return E.jourMois(o.date); }))) + ". Cela se compte à l'Établi.</p>";
      if (ui.pourquoi === k) h += '<p class="cle-pourquoi">' + esc(E.phraseEquite(S(), ui.acteur, m, cid)) + "</p>";
      h += '<div class="cle-actes">';
      if (!moi && S().membres[ui.acteur].role !== "passage") h += A.lien("Pourquoi cette clé ?", "pourquoi", { cle: k });
      h += A.bouton("Tenue oubliée aujourd'hui", "tenue-oubliee", { membre: m, cle: cid }, { cls: "btn--petit" });
      if (E.peutConstater(S(), m, cid, ui.acteur)) h += A.bouton("Constater un incident de sécurité", "feuille", { type: "incident", membre: m, cle: cid }, { cls: "btn--petit", navigation: true });
      h += "</div>";
    } else if (e === "en_reprise") {
      var r = S().reprises[k];
      h += '<p class="cle-message">Le brevet reste. La clé demande une reprise : le geste, une fois, avec quelqu\'un.</p>' +
        '<p class="note">Depuis le ' + E.jourMois(r.depuis) + (r.motif === "securite" ? " : " + esc(min1(sansPoint(r.fait || "incident de sécurité"))) + "." + (r.par ? " Constaté par " + esc(P(r.par)) + "." : "")
          : " : trois oublis de tenue en quatorze jours, comptés à l'Établi.") + "</p>";
      if (E.peutAccompagnerReprise(S(), m, cid, ui.acteur)) h += '<div class="cle-actes">' + A.bouton("Reprise faite avec moi", "reprise-faire", { membre: m, cle: cid }, { cls: "btn--plein" }) + "</div>";
      else if (moi) h += '<p class="note">Elle se fait avec un adulte, ou avec quelqu\'un qui tient la même clé. C\'est cette personne qui le note.</p>';
    } else if (e === "a_remettre") {
      h += '<p class="cle-message">Brevet acquis. La clé sera remise à l\'Établi.</p>';
    } else if (e === "attend_age") {
      h += '<p class="cle-message">' + (moi ? esc(E.formuleCalendrier(S(), m, cid))
        : esc(P(m)) + " a le savoir-faire. Il manque l'âge : c'est le calendrier. Le " + E.jourMois(E.anniversaire(S(), m, c.age), true) + ".") + "</p>" +
        '<p class="note">' + c.age + " ans : " + esc(c.raison) + ".</p>";
    }
    return h + "</div></article>";
  }
  function trousseau() {
    var m = ui.trousseauDe, moi = m === ui.acteur, foyer = E.duFoyer(S()), h = '<div class="trousseau">';
    h += '<div class="trousseau-de" role="group" aria-label="Le trousseau de"><span>Le trousseau de :</span>' + foyer.map(function (x) {
      return '<button type="button" class="trousseau-qui' + (x === m ? " actif" : "") + '" data-a="aller" data-ecran="trousseau" data-de="' + x + '" aria-pressed="' + (x === m) + '" aria-label="' + esc(P(x)) + '">' +
        X.poincon(S(), x, { taille: 36, acteur: x === m }) + "</button>";
    }).join("") + '<strong class="trousseau-nom">' + esc(P(m)) + "</strong></div>";
    h += rail(m) + A.simule("le porte-clés de l'entrée, une clé en bois par brevet.");
    var par = {};
    ["active", "en_reprise", "a_remettre", "attend_age", "a_venir"].forEach(function (e) { par[e] = E.clesDe(S(), m, e); });
    if (par.en_reprise.length) h += '<section class="bloc"><h3 class="bloc-titre">En reprise</h3>' + par.en_reprise.map(function (c) { return ficheCle(m, c, "en_reprise"); }).join("") + "</section>";
    if (par.a_remettre.length) h += '<section class="bloc"><h3 class="bloc-titre">À remettre</h3>' + par.a_remettre.map(function (c) { return ficheCle(m, c, "a_remettre"); }).join("") + "</section>";
    if (par.attend_age.length) h += '<section class="bloc"><h3 class="bloc-titre">Il manque l\'âge</h3>' + par.attend_age.map(function (c) { return ficheCle(m, c, "attend_age"); }).join("") + "</section>";
    h += '<section class="bloc"><h3 class="bloc-titre">Clés actives</h3>';
    if (!par.active.length) h += '<p class="vide">Aucune clé pour l\'instant. Rien n\'est retiré de ce que ' + (moi ? "tu faisais" : esc(P(m)) + " faisait") + " déjà.</p>";
    else h += par.active.map(function (c) { return ficheCle(m, c, "active"); }).join("");
    h += "</section>";
    if (par.a_venir.length) {
      h += '<section class="bloc"><h3 class="bloc-titre">À venir</h3>';
      D.METIERS.forEach(function (met) {
        var l = par.a_venir.filter(function (c) { return D.CLE[c].brevet.slice(0, 3) === met.id; });
        if (!l.length) return;
        h += '<details class="avenir"' + A.ouvert("avenir-" + m + "-" + met.id, false) + "><summary>" + X.picto(met.id, 20) + "<span>" + esc(A.maj(met.nom)) + "</span>" +
          '<span class="avenir-cles" aria-hidden="true">' + l.map(function () { return X.cle("a_venir", null, 26); }).join("") + "</span></summary>" +
          l.map(function (c) {
            var def = D.CLE[c];
            return '<button type="button" class="avenir-cle" data-a="aller" data-ecran="carte" data-carte="metiers" data-metier="' + met.id + '" data-brevet="' + def.brevet + '">' + X.cle("a_venir", null, 44) +
              '<span><strong>La clé ' + esc(def.nom) + "</strong><span>" + esc(A.maj(def.droit)) + '.</span><span class="avenir-manque">Il manque : ' + esc(E.ceQuiManque(S(), m, c).join(", ")) + ".</span></span></button>";
          }).join("") + "</details>";
      });
      h += "</section>";
    }
    h += '<section class="bloc bloc--jamais" id="ne-se-gagne-pas"><h3 class="bloc-titre">Ce qui ne se gagne pas</h3><p>Ce qui ne dépend d\'aucun brevet : ' +
      esc(S().reglages.ne_se_gagne_pas.join(", ")) + '.</p><p class="note">Aucune clé n\'y touche. Les brevets des Écrans n\'achètent pas des minutes : ils enlèvent le surveillant.</p></section>';
    return h + "</div>";
  }

  // ====================================================================
  // Le Livre d'or
  // ====================================================================
  function livreDeLaMaison() {
    var us = Object.keys(S().postes).filter(function (pid) { return S().postes[pid].statut === "usage"; });
    var h = '<div class="feuillet"><p class="feuillet-marque">' + A.lien(X.icone("retour", 18) + " Le Livre d'or", "aller", { ecran: "livre", feuillet: "0" }) + "</p>" +
      '<div class="feuillet-page"><h2>Le Livre de la maison</h2><p class="feuillet-sous">' + esc(D.FAMILLES[st.famille].nom) + "." + (S().livre_imprime_le ? " Imprimé le " + E.jourMois(S().livre_imprime_le, true) + "." : "") + "</p>";
    h += "<h3>Les usages, et qui les tient</h3>";
    h += us.length ? "<ul>" + us.map(function (pid) {
      var p = S().postes[pid], dbl = E.doublurePar(S(), pid);
      return "<li><strong>" + esc(A.maj(nomUsage(pid))) + "</strong>" + (p.jours.length === 7 || p.modele === "diner" ? "" : " du " + esc(A.liste(p.jours.map(function (j) { return JOURS_LONGS[j]; })))) +
        " : " + esc(P(p.titulaire)) + (dbl ? ", en doublure avec " + esc(P(dbl)) : "") + ".</li>";
    }).join("") + "</ul>" : "<p>Aucun usage pour l'instant.</p>";
    h += "<h3>Les clés de chacun</h3>";
    E.duFoyer(S()).forEach(function (m) {
      var cl = E.clesDe(S(), m, "active");
      h += '<p class="feuillet-cles"><strong>' + esc(P(m)) + "</strong> — " + (cl.length ? esc(cl.map(function (c) { return D.CLE[c].nom.replace(/^(du|de la|de l'|des|de) ?/, ""); }).join(", ")) : "aucune") + ".</p>";
    });
    h += "<h3>Qui peut montrer quoi</h3><dl>";
    D.METIERS.forEach(function (met) {
      var lignes = [];
      ["A", "C", "P"].forEach(function (n) {
        var qui = Object.keys(S().membres).filter(function (m) {
          return E.gestesDuBrevet(met.id + "-" + n).every(function (g) { return E.geste(S(), m, g).q >= 3; });
        });
        if (qui.length) lignes.push(D.NIVEAUX[n].nom + " : " + A.prenoms(qui));
      });
      h += "<dt>" + X.picto(met.id, 18) + esc(A.maj(met.nom)) + "</dt><dd>" + (lignes.length ? esc(lignes.join(" ; ")) + "." : "Personne encore : à apprendre ensemble, ou ailleurs.") + "</dd>";
    });
    h += "</dl></div>" + A.simule("l'impression du Livre de la maison : cet aperçu à l'écran en tient lieu, rien ne part à l'imprimante.") + "</div>";
    return h;
  }
  function livre() {
    if (ui.feuillet && (E.etape(S()) >= 4 || S().livre_imprime_le)) return livreDeLaMaison();
    var h = '<div class="livre"><h2 class="livre-titre">Le Livre d\'or</h2>';
    h += '<div class="livre-ecrire">' + A.bouton(X.icone("plume", 20) + "<span>Écrire un merci</span>", "feuille", { type: "merci" }, { cls: "btn--plein", navigation: true }) +
      '<p class="note">Un merci se lit à l\'Établi.</p></div>';
    if (E.etape(S()) >= 4 || S().livre_imprime_le) {
      h += '<div class="livre-maison"><p><strong>Le Livre de la maison</strong> : les usages et qui les tient, les clés de chacun, qui peut montrer quoi.' +
        (S().livre_imprime_le ? " Imprimé le " + E.jourMois(S().livre_imprime_le, true) + "." : "") + "</p>" +
        A.bouton("Voir la page imprimée", "aller", { ecran: "livre", feuillet: "1" }, { navigation: true }) + "</div>";
    }
    var s = S().saison;
    h += '<p class="livre-saison">Saison ' + s.n + ", ouvrage commun : " + esc(nomOuvrage(s.ouvrage)) + (s.realise ? ", fait le " + esc(A.jour(s.realise)) : ", à faire avant le " + E.jourMois(s.fin)) + ".</p>";
    var fil = S().livre.slice().map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return a.x.date === b.x.date ? b.i - a.i : (a.x.date < b.x.date ? 1 : -1); });
    if (!fil.length) h += '<p class="vide">Le Livre d\'or est vide. Il se remplit quand quelqu\'un dit merci.</p>';
    h += '<div class="fil">';
    fil.forEach(function (e) {
      var x = e.x;
      if (x.genre === "merci") {
        h += '<article class="merci"><p class="merci-texte">« ' + esc(x.texte) + " »</p>" +
          '<p class="merci-signe">' + X.poincon(S(), x.de, { taille: 24 }) + "<span>" + esc(P(x.de)) + ", pour " + esc(P(x.pour)) + ", " + esc(A.jour(x.date)) + "</span>" +
          (x.lu_le ? "" : '<span class="merci-a-lire">à lire à l\'Établi</span>') + "</p></article>";
      } else {
        h += '<article class="ouvrage"><p class="ouvrage-marque">Ouvrage commun, ' + esc(A.jour(x.date)) + '</p><h3 class="ouvrage-titre">' + esc(x.titre) + "</h3>" +
          '<p class="ouvrage-texte">' + esc(x.texte) + '</p><dl class="ouvrage-parts">' + Object.keys(x.parts || {}).map(function (m) {
            return "<dt>" + X.poincon(S(), m, { taille: 24 }) + esc(P(m)) + "</dt><dd>" + esc(x.parts[m]) + "</dd>";
          }).join("") + "</dl></article>";
      }
    });
    return h + "</div></div>";
  }

  // ------------------------------------------------------------ actions
  var act = A.actions;
  act["poste-tenir"] = function (el) { A.emettre({ type: "poste_tenir", poste: el.getAttribute("data-poste") }); A.fermerFeuille(); };
  act["poste-attente"] = function (el) { A.emettre({ type: "poste_attente", poste: el.getAttribute("data-poste") }); A.fermerFeuille(); };
  act["poste-releve"] = function (el) { A.emettre({ type: "poste_releve", poste: el.getAttribute("data-poste"), par: ui.acteur }); A.fermerFeuille(); };
  act["recit-confirmer"] = function (el) {
    A.emettre({ type: "recit_confirmer", membre: el.getAttribute("data-membre"), geste: el.getAttribute("data-geste"), par: ui.acteur });
  };
  act["ouvrir-etabli"] = function () { ui.temps = S().etablis.ouvert ? (ui.temps || 1) : 0; A.aller("etabli"); };
  act["reveiller"] = function () { if (A.emettre({ type: "app_reveiller" })) A.avis("L'app est rouverte. Elle ne se rendormira pas seule."); };
  act["pli-cocher"] = function (el) {
    var m = el.getAttribute("data-membre"), p = el.getAttribute("data-pli");
    if (A.emettre({ type: "pli_cocher", membre: m, pli: p }) && S().plis[m][p].etat === "pris") A.avis("Trente fois. Le pli est pris : il quitte ton carnet.");
  };
  act["pli-de-cote"] = function (el) {
    if (A.emettre({ type: "pli_mettre_de_cote", membre: el.getAttribute("data-membre"), pli: el.getAttribute("data-pli") })) A.avis("Pli mis de côté. Son compte est gardé.");
  };
  act["pli-choisir"] = function (el) {
    if (A.emettre({ type: "pli_choisir", membre: el.getAttribute("data-membre"), modele: el.getAttribute("data-modele") })) A.fermerFeuille();
  };
  act["metier"] = function (el) {
    var id = el.getAttribute("data-metier");
    ui.metier = ui.metier === id ? null : id; ui.brevet = null;
    A.rendre();
    var t = document.querySelector(".metier--ouvert");
    if (t && racine.matchMedia && !racine.matchMedia("(min-width: 900px)").matches && t.scrollIntoView) t.scrollIntoView({ block: "start" });
  };
  act["pourquoi"] = function (el) { ui.pourquoi = ui.pourquoi === el.getAttribute("data-cle") ? null : el.getAttribute("data-cle"); A.rendre(); };
  act["tenue-oubliee"] = function (el) {
    if (A.emettre({ type: "tenue_oubliee", membre: el.getAttribute("data-membre"), cle: el.getAttribute("data-cle"), par: ui.acteur })) A.avis("Oubli de tenue noté. Cela se compte à l'Établi, pas avant.");
  };
  act["reprise-faire"] = function (el) {
    if (A.emettre({ type: "reprise_faire", membre: el.getAttribute("data-membre"), cle: el.getAttribute("data-cle"), avec: ui.acteur })) A.avis("Reprise faite. La clé est de nouveau active.");
  };

  racine.FQ_ECRANS = { maison: maison, carnet: carnet, carte: carte, trousseau: trousseau, livre: livre,
                       outils: { ligneGeste: ligneGeste, jaugeEnfant: jaugeEnfant, metierDuPoste: metierDuPoste, joursDits: joursDits,
                                 nomUsage: nomUsage, nomOuvrage: nomOuvrage, dePrenom: dePrenom, exigenceDite: exigenceDite,
                                 heure: heure, min1: min1, sansPoint: sansPoint, JOURS_LONGS: JOURS_LONGS, JOURS_COURTS: JOURS_COURTS,
                                 blocCharpente: blocCharpente, phraseCharpente: phraseCharpente } };
})(window);
