/* Le Compagnonnage — dessins en SVG, tracés par le code.
 * Quarts, poinçons, clés, pictogrammes des métiers, icônes, Charpente.
 * Les couleurs viennent de la feuille de style (classes et currentColor).
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE;

  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ------------------------------------------------------------- le quart
  var NOM_QUART = ["aucun quart", "premier quart : vu", "deuxième quart : fait avec",
                   "troisième quart : fait seul", "quatrième quart : transmis"];
  var SECTEUR = ["", "M12 12V2a10 10 0 0 1 10 10Z", "M12 12V2a10 10 0 0 1 0 20Z", "M12 12V2a10 10 0 1 1-10 10Z", ""];
  function quart(q, taille) {
    var t = taille || 24;
    return '<svg class="quart quart--' + q + '" viewBox="0 0 24 24" width="' + t + '" height="' + t +
      '" role="img" aria-label="' + NOM_QUART[q] + '">' +
      '<circle class="quart-fond" cx="12" cy="12" r="10"/>' +
      (q === 4 ? '<circle class="quart-plein" cx="12" cy="12" r="10"/>' : q ? '<path class="quart-plein" d="' + SECTEUR[q] + '"/>' : "") +
      '<path class="quart-croix" d="M12 2.5v19M2.5 12h19"/>' +
      '<circle class="quart-trait" cx="12" cy="12" r="10"/></svg>';
  }

  // ----------------------------------------------------------- le poinçon
  // Double cercle et initiale : la marque d'une personne. Jamais de portrait (D56).
  function poincon(etat, membre, options) {
    var o = options || {}, m = etat.membres[membre];
    if (!m) return "";
    var t = o.taille || 32;
    var cls = "poincon" + (m.role === "passage" ? " poincon--passage" : "") + (o.acteur ? " poincon--acteur" : "") +
      (o.cls ? " " + o.cls : "");
    return '<svg class="' + cls + '" viewBox="0 0 32 32" width="' + t + '" height="' + t + '" role="img" aria-label="' +
      esc(m.prenom) + '"><circle class="poincon-dehors" cx="16" cy="16" r="14.5"/>' +
      '<circle class="poincon-dedans" cx="16" cy="16" r="11"/>' +
      '<text x="16" y="21" text-anchor="middle">' + esc(m.initiale) + "</text></svg>";
  }

  // --------------------------------------------------------------- la clé
  // Anneau, tige, panneton à deux dents ; ruban de la couleur du niveau.
  // active : pleine · à remettre : pointillée · attend l'âge : contour et calendrier ·
  // en reprise : accrochée à l'envers, ruban orange · à venir : contour gris.
  var NOM_CLE = { active: "clé active", a_remettre: "clé à remettre", attend_age: "clé qui attend l'âge",
                  en_reprise: "clé en reprise, accrochée à l'envers", a_venir: "clé à venir" };
  function cle(etatCle, niveau, taille) {
    var h = taille || 72, w = Math.round(h * 40 / 84);
    var ruban = etatCle === "a_venir" ? "" :
      '<path class="cle-ruban" d="M13.5 11.5 4.5 20l4.2 1.6L6.6 27l5.6-2.4L18 15.2Z"/>';
    var calendrier = etatCle !== "attend_age" ? "" :
      '<g class="cle-calendrier"><rect x="25.5" y="30" width="13" height="12" rx="1.5"/><path d="M25.5 34h13M29 28.5v3M35 28.5v3"/></g>';
    return '<svg class="cle cle--' + etatCle + (niveau ? " cle--" + niveau : "") + '" viewBox="0 0 40 84" width="' + w +
      '" height="' + h + '" role="img" aria-label="' + NOM_CLE[etatCle] + '"><g class="cle-forme">' +
      '<path class="cle-tige" d="M17.5 27h5v29H31v5h-8.5v5H29v5h-6.5v6h-5Z"/>' +
      '<circle class="cle-anneau" cx="20" cy="18" r="11"/><circle class="cle-trou" cx="20" cy="18" r="5"/>' +
      ruban + "</g>" + calendrier + "</svg>";
  }

  // --------------------------------------------- pictogrammes des métiers
  var PICTO = {
    TAB: '<circle cx="12" cy="12" r="5.5"/><path d="M3 4v6.5M3 10.5V20M1.5 4v4.5a1.5 1.5 0 0 0 3 0V4M21 20V4c-1.6 1.4-2.2 3.6-2.2 6.5H21"/>',
    LIN: '<path d="M12 8.5V7.6a2.3 2.3 0 1 0-2.3-2.3M12 8.5 2.5 16.2c-.9.8-.4 2.3.8 2.3h17.4c1.2 0 1.7-1.5.8-2.3Z"/>',
    LOG: '<path d="M3 11.5 12 3.5l9 8M5.5 9.8V20.5h13V9.8M10 20.5v-6h4v6"/>',
    ATE: '<path d="M13.5 5.5 5 14l-1.5 4.5L8 17l8.5-8.5M12 4l8 8M14.5 2.5 21.5 9.5 19 12 12 5Z"/>',
    CAP: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    SOI: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/>',
    ENT: '<path d="M3 5.5h10.5v7H8l-3 2.6v-2.6H3ZM13.5 9.5H21v7h-2v2.6l-3-2.6h-5.5v-4"/>',
    ECR: '<rect x="4" y="2.5" width="16" height="19" rx="3"/><circle cx="12" cy="17.5" r="1" class="plein"/>'
  };
  function picto(metier, taille) {
    var t = taille || 24;
    return '<svg class="picto" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" aria-hidden="true">' + PICTO[metier] + "</svg>";
  }

  // ---------------------------------------------------------------- icônes
  var ICONE = {
    maison: '<path d="M3 11 12 3l9 8M5.5 9v11.5h13V9"/><path d="M12 3v17.5"/>',
    carnet: '<path d="M12 6.5C10 5 7 4.5 3 5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5ZM12 6.5v14"/>',
    carte: '<path d="m3 6 6-2.5 6 2.5 6-2.5V18l-6 2.5L9 18l-6 2.5ZM9 3.5V18M15 6v14.5"/>',
    trousseau: '<circle cx="8" cy="8" r="4.5"/><path d="m11.2 11.2 9.3 9.3M17 17l2.5-2.5M14 14l2-2"/>',
    livre: '<path d="M20.5 3.5C12 5 7 10 5 20.5M5 20.5c5-.5 9-3 11-7M9.5 12.5l5 1M12.5 8.5l5.5 1"/>',
    etabli: '<path d="M2.5 8h19v3.5h-19ZM5 11.5V21M19 11.5V21M5 16.5h14M9 8V4.5h6V8"/>',
    coche: '<path d="m4.5 12.5 5 5 10-11"/>',
    fermer: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calendrier: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    retour: '<path d="m15 5-7 7 7 7"/>',
    plume: '<path d="M20.5 3.5C12 5 7 10 5 20.5M5 20.5c5-.5 9-3 11-7"/>',
    lune: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z"/>'
  };
  function icone(nom, taille) {
    var t = taille || 24;
    return '<svg class="icone" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" aria-hidden="true">' + ICONE[nom] + "</svg>";
  }
  var TRIANGLE = '<svg class="triangle" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 1.5 11 10.5H1Z"/></svg>';

  // ------------------------------------------------------------ la Charpente
  // Une ferme : deux arbalétriers, un entrait, huit poteaux de deux assemblages.
  // En haut Compagnon, en bas Apprenti. Tenu : plein laiton. Sur une seule épaule
  // (ou moins que le seuil) : hachures. Sur personne : contour, vide.
  function nomSansArticle(nom) {
    var n = String(nom).replace(/^(la|le|les)\s+|^l['’]/i, "");
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  function charpente(etat, options) {
    var o = options || {}, ch = E.charpente(etat), s = [];
    s.push('<svg class="charpente" viewBox="4 0 336 200" role="img" aria-label="La Charpente : ' + ch.n +
      ' brevets sur 16 tiennent sur ' + E.enLettres(ch.seuil) + ' épaules">');
    s.push('<defs><pattern id="hachures" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="5" height="5" class="hach-fond"/><path d="M0 0v5" class="hach-trait"/></pattern></defs>');
    // la ferme
    s.push('<g class="ch-bois"><path d="M172 12v44M172 54l-52-23M172 54l52-23" class="ch-contrefiche"/>' +
      '<path d="M10 58 172 9l162 49" class="ch-arbaletrier"/>' +
      '<rect x="6" y="55" width="332" height="9" rx="2" class="ch-entrait"/>' +
      '<rect x="6" y="148" width="332" height="5" rx="1.5" class="ch-sabliere"/></g>');
    D.METIERS.forEach(function (m, i) {
      var x = 14 + 40 * i;
      ["C", "A"].forEach(function (niv, k) {
        var b = m.id + "-" + niv, por = ch.porteurs[b], y = 68 + 40 * k;
        var st = por.length >= ch.seuil ? "tenu" : por.length ? "partiel" : "vide";
        var noms = por.map(function (p) { return etat.membres[p].prenom; });
        var dit = D.METIER[m.id].nom + ", " + D.NIVEAUX[niv].nom + " : " +
          (por.length ? "porté par " + noms.join(", ") : "porté par personne");
        s.push('<g class="ch-ass ch-ass--' + st + '"' + (o.actif === false ? "" : ' data-a="feuille-assemblage" data-b="' + b +
          '" tabindex="0" role="button"') + ' aria-label="' + esc(dit) + '">');
        s.push('<rect x="' + (x - 2) + '" y="' + (y - 1) + '" width="40" height="40" class="ch-ass-zone"/>');     // cible de 44 px au toucher
        s.push('<rect x="' + x + '" y="' + y + '" width="36" height="38" rx="3" class="ch-ass-fond"/>');
        if (por.length) {
          var ini = por.map(function (p) { return etat.membres[p].initiale; });
          var lignes = ini.length <= 2 ? [ini] : [ini.slice(0, Math.ceil(ini.length / 2)), ini.slice(Math.ceil(ini.length / 2))];
          var corps = ini.length <= 2 ? 15 : 11.5;
          if (st === "partiel") {
            var hp = lignes.length === 1 ? 18 : 28;
            s.push('<rect x="' + (x + 5) + '" y="' + (y + 19 - hp / 2) + '" width="26" height="' + hp + '" rx="2" class="ch-ass-plaque"/>');
          }
          lignes.forEach(function (l, j) {
            var ty = y + 19 + corps * 0.36 + (lignes.length === 1 ? 0 : (j - 0.5) * (corps + 1));
            s.push('<text x="' + (x + 18) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-size="' + corps + '">' +
              esc(l.join(lignes.length === 1 && l.length === 2 ? " " : "")) + "</text>");
          });
        }
        s.push("</g>");
      });
      s.push('<g class="ch-metier" transform="translate(' + (x + 8) + ' 157)"><g transform="scale(.8333)">' + PICTO[m.id] + "</g></g>");
      // le nom du métier en entier, sans son article : « Table », « Linge », « Atelier »… (les trois lettres ne disaient rien)
      s.push('<text class="ch-nom" x="' + (x + 18) + '" y="193" text-anchor="middle">' + esc(nomSansArticle(m.nom)) + "</text>");
    });
    s.push("</svg>");
    return s.join("");
  }

  // ------------------------------------------------------------ grille de pli
  function grillePli(n, total) {
    var s = '<span class="pli-grille" role="img" aria-label="' + n + " sur " + (total || 30) + '">';
    for (var i = 0; i < (total || 30); i++) s += '<i class="' + (i < n ? "fait" : "") + '"></i>';
    return s + "</span>";
  }

  // --------------------------------------------------------- jauge de charge
  // Rempli = « pris » ; repère vertical = la charge ; extrémité = le plafond (150 %).
  function jauge(pris, repere, plafond) {
    var p = plafond > 0 ? Math.min(100, 100 * pris / plafond) : 0, r = plafond > 0 ? 100 * repere / plafond : 0;
    return '<span class="jauge" aria-hidden="true"><span class="jauge-plein" style="width:' + p.toFixed(1) +
      '%"></span><span class="jauge-repere" style="left:' + r.toFixed(1) + '%"></span></span>';
  }

  racine.FQ_DESSINS = { esc: esc, quart: quart, NOM_QUART: NOM_QUART, poincon: poincon, cle: cle, picto: picto, icone: icone,
                        TRIANGLE: TRIANGLE, charpente: charpente, grillePli: grillePli, jauge: jauge };
})(window);
