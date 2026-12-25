/* L'Équipage — pictogrammes, médaillons et petits outils d'affichage.
   Tout est dessiné en SVG en ligne : aucun fichier d'image, aucun émoji.
   Expose FQ_VUE (global). */
(function (racine) {
  'use strict';

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Tracés sur une grille de 24, trait de 1,5, sans remplissage sauf mention. */
  var TRACES = {
    pont: '<path d="M3 17h18l-2.5 3.5h-13z"/><path d="M11 17V3.5"/><path d="M11 5l6.5 9.5H11z"/><path d="M9 7.5l-4 7h4z"/>',
    poste: '<circle cx="12" cy="12" r="8.5"/><rect x="8.5" y="8.5" width="7" height="7"/><rect x="10.8" y="10.8" width="2.4" height="2.4" fill="currentColor"/>',
    manoeuvres: '<path d="M2.5 8.5c2.5 0 3.5 1.2 4.5 2.5h10c1-1.3 2-2.5 4.5-2.5"/><path d="M8.5 11v5M15.5 11v5M5.5 16h13M5.5 19h13"/>',
    livre: '<path d="M12 6.5c-2.2-1.6-5.3-1.6-8.5 0v12c3.2-1.6 6.3-1.6 8.5 0 2.2-1.6 5.3-1.6 8.5 0v-12c-3.2-1.6-6.3-1.6-8.5 0z"/><path d="M12 6.5v12"/>',
    carre: '<rect x="6" y="8" width="12" height="8"/><circle cx="12" cy="4.2" r="1.6"/><circle cx="12" cy="19.8" r="1.6"/><circle cx="3" cy="12" r="1.6"/><circle cx="21" cy="12" r="1.6"/>',
    carte: '<path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    armement: '<path d="M15.8 3.2a4.6 4.6 0 0 0-4.4 6.4L3.5 17.5l3 3 7.9-7.9a4.6 4.6 0 0 0 6.4-4.4l-3 1.6-2.6-2.6z"/>',
    ancre: '<circle cx="12" cy="4.3" r="1.7"/><path d="M12 6v14.5M8 10h8M4.5 13.5c0 4.5 3.7 7 7.5 7s7.5-2.5 7.5-7"/><path d="M4.5 13.5l-1.7 2.3M19.5 13.5l1.7 2.3"/>',
    ancre_pleine: '<circle cx="12" cy="4.3" r="1.7"/><path d="M12 6v14.5M8 10h8" stroke-width="2.4"/><path d="M4.5 13.5c0 4.5 3.7 7 7.5 7s7.5-2.5 7.5-7" stroke-width="2.4"/><path d="M4.5 13.5l-1.7 2.3M19.5 13.5l1.7 2.3" stroke-width="2.4"/>',
    fanal: '<path d="M9.8 4.5a2.2 2.2 0 0 1 4.4 0"/><path d="M8 7.5h8l-1.2-3H9.2z"/><path class="verre" d="M8.4 7.5h7.2l1 9H7.4z"/><path d="M6.8 16.5h10.4v3H6.8z"/>',
    pavillon: '<path d="M6 2.5v19"/><path class="plein" d="M6 4.5h12v7.5H6z"/>',
    breche: '<path d="M4 5l5.5 4.5-3.5 3 6.5 3-3 3.2 8 1.3"/>',
    souffle: '<path d="M3 8h9.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12h14.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 16h6a2.4 2.4 0 1 1-2.4 2.4"/>',
    mille: '<path d="M3 5c5.5 0 6 7.5 11 9"/><path d="M17.5 10.5l4 4-4 4-4-4z"/>',
    sifflet: '<path d="M2.5 8h12"/><circle cx="17.5" cy="11.5" r="4"/><path d="M7 8v4.5h6.6"/><circle cx="17.5" cy="11.5" r="1" fill="currentColor"/>',
    vigie: '<path d="M2.5 15.5l9-5.2 2 3.5-9 5.2z"/><path d="M11.5 10.3l6-3.5 2.8 4.8-6 3.5z"/><path d="M19 6.2l2 3.5"/>',
    gabier: '<circle cx="12" cy="14.5" r="5.5"/><path d="M12 9V2.5"/><path d="M8.5 5.5c2.3 2.2 4.7 2.2 7 0"/><path d="M12 20v1.8"/>',
    coq: '<path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 8.5c0-2 2-2 2-4M13.5 8.5c0-2 2-2 2-4"/>',
    barreur: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.6"/><path d="M12 2v4.4M12 17.6V22M2 12h4.4M17.6 12H22M4.9 4.9l3.1 3.1M16 16l3.1 3.1M19.1 4.9L16 8M8 16l-3.1 3.1"/>',
    navigateur: '<circle cx="12" cy="5.5" r="1.7"/><path d="M12 2v1.8M11.3 7L6 21.5M12.7 7L18 21.5M8.4 15h7.2"/>',
    barometre: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12l4.2-4.2"/><path d="M12 5.2v1.6M5.2 12h1.6M17.2 12h1.6M7.2 7.2l1.1 1.1"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    sablier: '<path d="M6.5 3h11M6.5 21h11"/><path d="M8 3c0 5 8 5.5 8 9s-8 4-8 9"/><path d="M16 3c0 5-8 5.5-8 9s8 4 8 9"/>',
    cale: '<path d="M4 9.5h16V19H4z"/><path d="M3 6h18v3.5H3z"/><path d="M10 13.5h4"/>',
    initiative: '<path d="M2 12c3-5 6.6-7 10-7s7 2 10 7c-3 5-6.6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',
    coche: '<path d="M4 12.5l5 5L20 6.5"/>',
    retour: '<path d="M8 6l-5 5 5 5"/><path d="M3 11h11.5a5 5 0 0 1 0 10H11"/>',
    croix: '<path d="M6 6l12 12M18 6L6 18"/>',
    point: '<circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
    plume: '<path d="M20 4c-7 0-12 5-13 13l-2.5 3"/><path d="M20 4c0 7-4 11-11 12"/>',
    carton: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 8h7M8.5 12h7"/>',
    lune: '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/>'
  };
  /* À quel pictogramme renvoie chaque type de ligne du Livre. */
  var PICTO_LIGNE = {
    bloc: 'souffle', souffle: 'souffle', manoeuvre: 'mille', mille: 'mille', initiative: 'initiative', pas_faite: 'croix',
    pavillon: 'pavillon', permission: 'souffle', merci: 'fanal', breche: 'breche', reparation: 'coche',
    a_reprendre: 'retour', a_voir: 'plume', meteo: 'barometre', escale: 'ancre', carre: 'carre', mouillage: 'ancre',
    taille: 'poste', verdict: 'mille', solde: 'mille', etape: 'mille', semaine: 'sifflet', devoir: 'coche',
    brevet: 'sifflet', tete_a_tete: 'carre', absence: 'poste', reglement: 'plume', fausse: 'croix',
    effacement: 'lune', embarquement: 'ancre', carenage: 'armement', desarmement: 'ancre', imprime: 'livre', role_vacant: 'sifflet'
  };

  function picto(nom, taille, classe) {
    var t = taille || 24;
    return '<svg class="picto' + (classe ? ' ' + classe : '') + '" viewBox="0 0 24 24" width="' + t + '" height="' + t +
      '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (TRACES[nom] || TRACES.point) + '</svg>';
  }
  function pictoLigne(l) {
    if (l.type === 'pouvoir' && l.role && TRACES[l.role]) { return l.role; }
    if (l.type === 'manoeuvre' && l.genre === 'initiative') { return 'initiative'; }
    return PICTO_LIGNE[l.type] || 'point';
  }

  /* Pavillons du code international des signaux, dans un carré (x, y, c). */
  var BLEU = '#1f4e79', ROUGE = '#a8261d', BLANC = '#fffdf7';
  function pavillonSignal(lettre, x, y, c) {
    var r = function (dx, dy, w, h, fill) {
      return '<rect x="' + (x + dx * c) + '" y="' + (y + dy * c) + '" width="' + (w * c) + '" height="' + (h * c) + '" fill="' + fill + '"/>';
    };
    var s = r(0, 0, 1, 1, BLANC);
    switch (lettre) {
      case 'S': s += r(1 / 3, 1 / 3, 1 / 3, 1 / 3, BLEU); break;
      case 'H': s += r(0.5, 0, 0.5, 1, ROUGE); break;
      case 'C': s += r(0, 0, 1, 0.2, BLEU) + r(0, 0.4, 1, 0.2, ROUGE) + r(0, 0.8, 1, 0.2, BLEU); break;
      case 'J': s += r(0, 0, 1, 1 / 3, BLEU) + r(0, 2 / 3, 1, 1 / 3, BLEU); break;
      case 'E': s += r(0, 0, 1, 0.5, BLEU) + r(0, 0.5, 1, 0.5, ROUGE); break;
      case 'T': s += r(0, 0, 1 / 3, 1, ROUGE) + r(2 / 3, 0, 1 / 3, 1, BLEU); break;
      default: s += r(0.25, 0.25, 0.5, 0.5, '#56616a');
    }
    return s + '<rect x="' + x + '" y="' + y + '" width="' + c + '" height="' + c + '" fill="none" stroke="#16242e" stroke-width="1"/>';
  }
  /* Le médaillon : disque blanc, anneau à l'encre, pavillon de l'initiale. Pas de visage. */
  function medaillon(m, taille, options) {
    var o = options || {}, t = taille || 48;
    var classes = 'med' + (o.acteur ? ' est-acteur' : '') + (o.absent ? ' est-absent' : '');
    var hachures = o.absent
      ? '<path d="M8 40L40 8M2 30L30 2M18 46L46 18" stroke="#56616a" stroke-width="2.5" opacity="0.75"/>' : '';
    return '<svg class="' + classes + '" viewBox="0 0 48 48" width="' + t + '" height="' + t + '" aria-hidden="true" focusable="false">' +
      '<circle cx="24" cy="24" r="22.5" fill="' + BLANC + '" stroke="#16242e" stroke-width="1.5"/>' +
      pavillonSignal(m.pavillonSignal, 13, 13, 22) + hachures +
      (o.acteur ? '<circle cx="24" cy="24" r="22" fill="none" stroke="#9c1a5b" stroke-width="4"/>' : '') + '</svg>';
  }

  function pluriel(n, un, plusieurs) { return n + ' ' + (n > 1 ? plusieurs : un); }
  var EN_LETTRES = ['Aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept'];
  function enLettres(n) { return EN_LETTRES[n] || String(n); }

  racine.FQ_VUE = { esc: esc, picto: picto, pictoLigne: pictoLigne, medaillon: medaillon, pavillonSignal: pavillonSignal,
    pluriel: pluriel, enLettres: enLettres, traces: TRACES };
})(typeof window !== 'undefined' ? window : globalThis);
