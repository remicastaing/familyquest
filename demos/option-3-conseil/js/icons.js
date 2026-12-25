/* Option 3 — Le Conseil. Dessins en SVG en ligne : trait d'encre de 2 px, aplats de deux tons au plus.
   Aucune image, aucune police d'icônes, aucun émoji. Tout suit `currentColor`. */
(function (racine) {
  'use strict';
  var T = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  function svg(vb, corps, classe, style) {
    return '<svg class="ic ' + (classe || '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false"' + (style ? ' style="' + style + '"' : '') + '>' + corps + '</svg>';
  }
  function p(d, plus) { return '<path d="' + d + '" ' + (plus || T) + '/>'; }

  /* L'ammonite : une spirale et ses cloisons. */
  function spirale(cx, cy, r, tours) {
    var d = '', cloisons = '', n = Math.round(tours * 24), i, a, ray, x, y;
    for (i = 0; i <= n; i++) {
      a = (i / 24) * Math.PI * 2; ray = r * Math.pow(i / n, 1.15);
      x = cx + Math.cos(a) * ray; y = cy + Math.sin(a) * ray;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      if (i > n - 24 && i % 3 === 0) {
        var ri = r * Math.pow(Math.max(0, i - 24) / n, 1.15);
        cloisons += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + (cx + Math.cos(a) * ri).toFixed(1) + ' ' + (cy + Math.sin(a) * ri).toFixed(1);
      }
    }
    return p(d) + '<path d="' + cloisons + '" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
  }

  var EMBLEMES = {
    de: '<rect x="14" y="14" width="20" height="20" rx="4" transform="rotate(-10 24 24)" ' + T + '/><g fill="currentColor"><circle cx="19.5" cy="20.5" r="1.7"/><circle cx="28.5" cy="19" r="1.7"/><circle cx="24" cy="24" r="1.7"/><circle cx="19.5" cy="29" r="1.7"/><circle cx="28.5" cy="27.5" r="1.7"/></g>',
    fougere: p('M22 39C22 29 24 18 31 9M23 33l-7-3M23.5 28l-7.5-4M24.5 23l-7-4.5M26 18l-5.5-5M23 33l8-1M24 28l8.5-2M25.5 23l8-3M27.5 18l6-3.5'),
    plume: p('M13 37C17 23 25 12 37 9c0 11-6 21-19 24zM13 37L30 18M22 30l6-1M25 26l6-2M19 27l1-6M23 22l1-6'),
    fusee: p('M24 8c6 6 7 16 5 23H19c-2-7-1-17 5-23zM19 26l-5 8 6-3M29 26l5 8-6-3M22 34l2 6 2-6') + '<circle cx="24" cy="19" r="3" ' + T + '/>',
    astre: '<circle cx="24" cy="24" r="9" ' + T + '/>' + p('M24 9v3M24 36v3M9 24h3M36 24h3')
  };
  function marque(m, taille) {
    if (!m) return '';
    var t = taille || 48;
    return '<span class="marque" style="--c:' + m.couleur + ';width:' + t + 'px;height:' + t + 'px" title="' + m.prenom + '">' +
      svg('0 0 48 48', EMBLEMES[m.embleme] || EMBLEMES.astre) + '</span>';
  }

  var I = {
    marque: marque,
    ammonite: function (c) { return svg('0 0 64 64', spirale(31, 33, 26, 3.2), c); },
    bougie: function (allumee, c) {
      return svg('0 0 64 104',
        (allumee ? '<ellipse class="halo" cx="32" cy="30" rx="26" ry="28" fill="#E8A33D" opacity=".16"/><path class="flamme" d="M32 10c7 9 10 15 10 21a10 10 0 0 1-20 0c0-6 3-12 10-21z" fill="#E8A33D" stroke="#8A6420" stroke-width="1.5"/><path class="flamme" d="M32 24c3 4 4.500 6.500 4.500 9a4.500 4.500 0 0 1-9 0c0-2.500 1.500-5 4.500-9z" fill="#FBEFD5"/>' : '') +
        p('M32 ' + (allumee ? 41 : 38) + 'v8') +
        '<path d="M22 50h20v38H22z" fill="#FBEFD5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        p('M22 58c3 2 5 2 6 6') + '<ellipse cx="32" cy="92" rx="22" ry="6" fill="#C19A6B" stroke="currentColor" stroke-width="2"/>', 'bougie ' + (allumee ? 'allumee ' : '') + (c || ''));
    },
    boite: function (c) {
      return svg('0 0 112 88',
        '<path d="M12 30h88v50H12z" fill="#C19A6B" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M12 30l10-16h68l10 16z" fill="#EAE2D2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M38 22h36" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' +
        p('M12 44h88M30 80V44M82 80V44'), 'boite ' + (c || ''));
    },
    sablier: function (reste, c) {
      /* reste : part du sable encore en haut, de 1 (plein) à 0 (vide). */
      var r = Math.max(0, Math.min(1, reste)), haut = 66 * r, bas = 66 * (1 - r);
      return svg('0 0 120 200',
        '<defs><clipPath id="bulbeH"><path d="M24 22h72c0 34-22 52-34 76h-4C46 74 24 56 24 22z"/></clipPath><clipPath id="bulbeB"><path d="M24 178h72c0-34-22-52-34-76h-4C46 126 24 144 24 178z"/></clipPath></defs>' +
        '<rect x="24" y="' + (98 - haut).toFixed(1) + '" width="72" height="' + haut.toFixed(1) + '" fill="#E8A33D" clip-path="url(#bulbeH)"/>' +
        '<rect x="24" y="' + (178 - bas).toFixed(1) + '" width="72" height="' + bas.toFixed(1) + '" fill="#E8A33D" clip-path="url(#bulbeB)"/>' +
        (r > 0 && r < 1 ? '<path class="filet" d="M60 98v' + (78 - bas).toFixed(1) + '" stroke="#E8A33D" stroke-width="2.5" stroke-dasharray="3 3"/>' : '') +
        p('M24 22c0 34 22 52 34 76h4c12-24 34-42 34-76M24 178c0-34 22-52 34-76M96 178c0-34-22-52-34-76') +
        '<path d="M16 12h88v10H16zM16 178h88v10H16z" fill="#8A6420" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>', 'sablier ' + (c || ''));
    },
    gong: function (c) {
      return svg('0 0 96 96', p('M14 90V12h68v78M8 90h14M74 90h14M36 12v10M60 12v10') +
        '<circle class="disque" cx="48" cy="48" r="26" fill="#8A6420" stroke="currentColor" stroke-width="2"/><circle cx="48" cy="48" r="9" ' + T + ' opacity=".7"/>' +
        '<path d="M80 62l10 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="79" cy="60" r="5" fill="#EAE2D2" stroke="currentColor" stroke-width="2"/>', 'gong ' + (c || ''));
    },
    panier: function (plein, c) {
      return svg('0 0 80 60', (plein ? '<path d="M24 26V8h12v18M44 26V12h12v14" fill="#243240" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' : '') +
        '<path d="M8 26h64l-8 28H16z" fill="#C19A6B" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' + p('M11 36h58M14 45h52M26 26l4 28M40 26v28M54 26l-4 28'), c);
    },
    registre: function (c) {
      return svg('0 0 64 48', '<path d="M4 8c10-4 20-4 28 2 8-6 18-6 28-2v32c-10-4-20-4-28 2-8-6-18-6-28-2z" fill="#F6F1E7" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' + p('M32 10v32M10 16c6-1 11 0 16 2M10 23c6-1 11 0 16 2M38 18c5-2 10-3 16-2M38 25c5-2 10-3 16-2'), c);
    },
    sceau: function (c) {
      return svg('0 0 48 48', '<path d="M24 5c4 0 5 3 9 4s7 1 8 5-2 6-1 10 4 6 1 10-6 2-9 5-4 6-8 6-5-3-9-5-7-1-9-5 1-6 0-10-3-7-1-10 5-4 9-5 6-5 10-5z" fill="#9E3B2E"/>' +
        '<path d="M28 18c-2-2-8-2-8 2s8 3 8 7-6 4-9 2" fill="none" stroke="#F6F1E7" stroke-width="2.5" stroke-linecap="round"/>', c);
    },
    cadenas: function (c) { return svg('0 0 24 24', '<rect x="5" y="11" width="14" height="10" rx="2" ' + T + '/>' + p('M8 11V8a4 4 0 0 1 8 0v3M12 15v3'), c); },
    cahier: function (c) {
      return svg('0 0 96 120', '<path d="M12 6h72v108H12z" fill="#F6F1E7" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M26 6v108" stroke="#9E3B2E" stroke-width="1.2" opacity=".6"/><path d="M12 30h72M12 44h72M12 58h72M12 72h72M12 86h72M12 100h72" stroke="#55606E" stroke-width="1" opacity=".45"/>' +
        '<path d="M32 25c8-3 16 2 26-1M32 39c10-2 20 2 40-1M32 53c8-1 14 1 30 0M32 67c12-2 22 1 38-1M32 81c6-1 12 1 22 0" fill="none" stroke="#1F2A37" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>', c);
    },
    plume: function (c) { return svg('0 0 48 48', EMBLEMES.plume, c); },
    longuevue: function (c) { return svg('0 0 48 48', p('M6 30l22-10 4 8-22 10zM28 20l10-5 5 10-11 5M12 36l-4 8M18 33l2 11'), c); },
    veilleur: function (c) { return svg('0 0 48 48', '<g fill="currentColor"><circle cx="24" cy="10" r="3.500"/><circle cx="37" cy="20" r="3.500"/><circle cx="32" cy="36" r="3.500"/><circle cx="16" cy="36" r="3.500"/><circle cx="11" cy="20" r="3.500"/></g>', c); },
    petitSablier: function (c) { return svg('0 0 48 48', p('M14 8h20M14 40h20M16 8c0 9 8 11 8 16s-8 7-8 16M32 8c0 9-8 11-8 16s8 7 8 16M19 36h10'), c); },
    petiteBougie: function (c) { return svg('0 0 48 48', p('M24 6c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10zM18 24h12v16H18zM12 42h24'), c); },
    role: function (role, c) {
      return ({ presidence: function () { return svg('0 0 64 64', spirale(31, 33, 24, 2.6), c); }, temps: I.petitSablier, scribe: I.plume, hote: I.petiteBougie, veilleur: I.veilleur })[role](c);
    },
    verdict: function (v, c) {
      var corps = v === 'tenu' ? '<circle cx="12" cy="12" r="9" fill="currentColor" stroke="currentColor" stroke-width="2"/>'
        : v === 'a_moitie' ? '<circle cx="12" cy="12" r="9" ' + T + '/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/>'
          : v === 'pas_tenu' ? '<circle cx="12" cy="12" r="9" ' + T + '/>'
            : '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 4"/>';
      return svg('0 0 24 24', corps, 'verdict ' + (c || ''));
    },
    pouce: function (sens, c) {
      var tourne = sens === 'leve' ? 0 : sens === 'plat' ? 90 : 180;
      return svg('0 0 24 24', '<g transform="rotate(' + tourne + ' 12 12)">' + p('M7 11v9H4v-9zM7 11l4-7c1.500 0 2.500 1 2.500 2.500V10h5a2 2 0 0 1 2 2.300l-1 6a2 2 0 0 1-2 1.700H7') + '</g>', 'pouce ' + (c || ''));
    },
    epingle: function (c) { return svg('0 0 24 24', '<circle cx="12" cy="7" r="4" fill="currentColor"/>' + p('M12 11v10'), c); },
    papier: function (c) { return svg('0 0 24 24', p('M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h6'), c); },
    croix: function (c) { return svg('0 0 24 24', p('M6 6l12 12M18 6L6 18'), c); },
    chevron: function (sens, c) { return svg('0 0 24 24', p(sens === 'g' ? 'M15 5l-7 7 7 7' : sens === 'b' ? 'M5 9l7 7 7-7' : sens === 'h' ? 'M5 15l7-7 7 7' : 'M9 5l7 7-7 7'), c); },
    coche: function (c) { return svg('0 0 24 24', p('M5 13l5 5 9-11'), c); },
    onde: function (c) { return svg('0 0 96 32', p('M4 16h6M14 10v12M20 6v20M26 12v8M32 4v24M38 10v12M44 14v4M50 8v16M56 3v26M62 11v10M68 7v18M74 13v6M80 9v14M86 14v4M92 16h1'), c); },
    crayon: function (c) { return svg('0 0 24 24', p('M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'), c); },
    micro: function (c) { return svg('0 0 24 24', '<rect x="9" y="3" width="6" height="11" rx="3" ' + T + '/>' + p('M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'), c); },
    clavier: function (c) { return svg('0 0 24 24', '<rect x="3" y="6" width="18" height="12" rx="2" ' + T + '/>' + p('M7 10h1M11 10h1M15 10h1M7 14h10'), c); },
    telephone: function (c) { return svg('0 0 24 24', '<rect x="7" y="2" width="10" height="20" rx="2" ' + T + '/>' + p('M11 18h2'), c); },
    appareil: function (c) { return svg('0 0 24 24', p('M3 8h4l2-3h6l2 3h4v11H3z') + '<circle cx="12" cy="13" r="3.500" ' + T + '/>', c); },
    dosDeCarte: function (c) {
      return svg('0 0 60 84', '<rect x="2" y="2" width="56" height="80" rx="6" fill="#243240" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M30 12l18 30-18 30-18-30zM30 26l9 16-9 16-9-16z" fill="none" stroke="#E8A33D" stroke-width="1.6" stroke-linejoin="round"/><circle cx="30" cy="42" r="2.500" fill="#E8A33D"/>', c);
    },
    cadre: function (motif, c) {
      /* « Dessiné par le Scribe » : une vignette au trait, simulée. */
      var motifs = {
        lampe: p('M30 52l8-26h20l8 26zM40 26l-3-8h22l-3 8M22 40l-8-4M22 52H12M74 40l8-4M74 52h10M36 60c8 6 16 6 24 0'),
        coeur: p('M48 62C30 50 26 38 34 30c6-5 12-2 14 4 2-6 8-9 14-4 8 8 4 20-14 32z'),
        defaut: p('M20 56c10-22 18-22 26-6s14 12 28-16M24 30a5 5 0 1 0 .1 0M62 58l6 6 10-12')
      };
      return svg('0 0 96 76', '<rect x="4" y="4" width="88" height="68" rx="3" fill="#F6F1E7" stroke="currentColor" stroke-width="1.500" stroke-dasharray="1 0"/>' + (motifs[motif] || motifs.defaut), 'cadre ' + (c || ''));
    },
    picto: function (nom, c) {
      var P = {
        patere: p('M8 12h32M16 12v8a8 8 0 0 0 16 0M24 28v4M17 32h14l4 10H13z'),
        chaussures: p('M6 30c0-6 4-8 8-8l6 6 14 3c4 1 6 3 6 7H6zM6 34h34M18 26l3-3M23 28l3-3'),
        doigt: '<rect x="6" y="8" width="30" height="22" rx="3" ' + T + '/>' + p('M28 22v16M28 28l6-2c2 0 3 1 3 3v6c0 4-2 7-6 7h-3c-3 0-5-2-6-5l-2-6c2-2 4-1 5 1'),
        cartable: '<rect x="9" y="16" width="30" height="24" rx="4" ' + T + '/>' + p('M17 16v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M9 26h30M21 24v6h6v-6'),
        dents: p('M8 34l22-22 6 6-22 22zM27 9l3-3M31 13l3-3M35 17l3-3M12 38l-4 4'),
        lit: p('M6 38V14M6 28h36v10M6 22h10a4 4 0 0 1 4 4v2M20 28v-2a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v2M42 38v4M6 38v4'),
        pyjama: p('M16 8l-10 6 4 8 6-3v21h16V19l6 3 4-8-10-6c-2 4-14 4-16 0zM24 16v6M24 28v1M24 34v1'),
        livre: p('M6 10c6-3 12-3 18 1 6-4 12-4 18-1v26c-6-3-12-3-18 1-6-4-12-4-18-1zM24 11v26'),
        assiette: '<circle cx="26" cy="24" r="13" ' + T + '/><circle cx="26" cy="24" r="7" ' + T + ' opacity=".6"/>' + p('M6 8v12a3 3 0 0 0 6 0V8M9 8v32'),
        gouter: p('M24 14c-6-4-14 0-14 10 0 9 6 16 10 16 2 0 2-1 4-1s2 1 4 1c4 0 10-7 10-16 0-10-8-14-14-10zM24 14c0-4 2-7 6-8'),
        cahier: '<rect x="10" y="6" width="28" height="36" rx="2" ' + T + '/>' + p('M16 6v36M21 16h12M21 23h12M21 30h8'),
        minuteur: '<circle cx="24" cy="27" r="14" ' + T + '/>' + p('M24 27l6-7M20 7h8M24 7v6M36 14l3-3')
      };
      return svg('0 0 48 48', P[nom] || P.cahier, 'picto ' + (c || ''));
    }
  };
  racine.FQ3Icons = I;
})(typeof window !== 'undefined' ? window : globalThis);
