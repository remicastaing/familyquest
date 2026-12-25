/* FQ — Le Monde commun. Pictogrammes parlants (§ 6.6) et médaillons (§ 6.5).
   Grille 48 × 48, trait de brou de 2,5 px, un seul aplat de couleur par
   pictogramme, jamais de texte. Aucun accès au DOM. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees;
  var BROU = "#3A332B", PAPIER = "#FBF7EE", AUBIER = "#D2A56B", LUM = "#C9C5BA", BRAISE = "#C24A22", LUEUR = "#F2B24A",
      EGL = "#B8506E", EAU = "#2F6A8E", ONDE = "#8DB4BC", PRE = "#9DB57A", TERRE = "#D9C39A", ENCRE = "#2B2620";
  var Q = {};

  function rond(cx, cy, ray) { return "M" + (cx - ray) + " " + cy + "a" + ray + " " + ray + " 0 1 0 " + 2 * ray + " 0a" + ray + " " + ray + " 0 1 0-" + 2 * ray + " 0z"; }
  function ovale(cx, cy, rx, ry) { return "M" + (cx - rx) + " " + cy + "a" + rx + " " + ry + " 0 1 0 " + 2 * rx + " 0a" + rx + " " + ry + " 0 1 0-" + 2 * rx + " 0z"; }
  function point(cx, cy, ray) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (ray || 1.6) + '" fill="' + BROU + '" stroke="none"/>'; }
  var RONDIN = '<g transform="rotate(-38 24 24)"><path d="M11 15h26a5 9 0 0 1 0 18H11z" fill="' + AUBIER + '"/><ellipse cx="11" cy="24" rx="5" ry="9" fill="' + PAPIER + '"/>' +
    '<ellipse cx="11" cy="24" rx="1.7" ry="3.4" stroke-width="1.6"/><path d="M22 20h9M27 28h7" stroke-width="1.6"/></g>';
  function petales(cx, cy, d, ray) {
    var s = "";
    for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += rond(Math.round((cx + Math.cos(a) * d) * 10) / 10, Math.round((cy + Math.sin(a) * d) * 10) / 10, ray); }
    return s;
  }
  var PETALES = petales(24, 24, 10, 7);
  var POUCE = { a: "M19 22l5-13c1-3 6-2 6 2l-1 9h9a4 4 0 0 1 4 4l-2 13a5 5 0 0 1-5 4H19z", b: "M7 21h12v22H7z", t: "M31 27h10M30 33h10" };
  var PANIER = { a: "M6 23h36l-4 18H10z", t: "M11 23c0-19 26-19 26 0M9 30h30M11 36h26M18 23l2 18M30 23l-2 18" };

  /* c : couleur de l'aplat ; a : tracés en aplat ; b : tracés en papier ; t : traits ; x : SVG libre. */
  var P = {
    /* — matières — */
    buche: { x: RONDIN },
    pierre: { c: LUM, a: "M7 31c0-9 8-15 18-15s16 5 16 13c0 7-7 10-17 10S7 38 7 31z", t: "M15 27c2-4 6-6 11-6" },
    braise: { c: BRAISE, a: "M24 43c-9 0-14-6-14-13c0-6 4-9 5-14c3 2 4 5 4 7c2-5 3-10 2-16c6 4 10 10 10 16c1-2 2-4 2-6c3 3 5 7 5 12c0 8-5 14-14 14z", b: "M24 39c-3 0-5-2-5-5s3-5 4-8c3 3 6 5 6 8s-2 5-5 5z" },
    fleur: { c: EGL, a: PETALES, b: rond(24, 24, 5) },
    goutte: { c: EAU, a: "M24 6C17 17 12 23 12 30a12 12 0 0 0 24 0C36 23 31 17 24 6z", x: '<path d="M18 30c0 4 2 6 5 7" stroke="' + PAPIER + '" stroke-width="2"/>' },
    /* — coups de main — */
    poules: { c: "#D9A441", a: "M8 27c0 9 6 14 15 14s14-6 14-14v-8c0-4-3-7-6-7s-5 3-5 7v3c-5 3-11 3-14-2c-3 1-4 4-4 7z", t: "M37 19l6 2-6 3M28 13c0-4 2-5 3-2c1-4 5-3 3 1M19 41v4M26 41v4M15 28c3 5 9 5 12 0", x: point(33, 18.5) },
    table: { c: ONDE, b: rond(24, 26, 12), a: rond(24, 26, 6.5), t: "M5 12v8a3 3 0 0 0 6 0v-8M8 12v30M43 42V12c-4 3-5 9-4 15h4" },
    debarrasser: { c: ONDE, a: ovale(24, 36, 17, 5) + ovale(24, 29, 17, 5) + ovale(24, 22, 17, 5) + ovale(24, 15, 17, 5), t: "M15 14c3 2 15 2 18 0" },
    compost: { c: PRE, a: "M11 21h26l-3 21H14z", t: "M11 21c0-13 26-13 26 0M13 29h22M17 15c1-4 4-4 5-1M26 13c2-3 6-2 6 2" },
    lave_vaisselle: { c: LUM, a: "M5 25h38l-4 16H9z", t: "M14 25v16M24 25v16M34 25v16M7 33h34", x: '<path d="M11 25c0-9 3-14 8-14s8 5 8 14M27 25c0-7 2-11 6-11s6 4 6 11" fill="' + PAPIER + '"/>' },
    linge: { c: ONDE, t: "M3 11c13 6 29 6 42 0M12 13v5M22 15v5M27 15v5M37 13v5", a: "M11 16l12 2v22H11zM26 18l12-2v18H26z" },
    bois: { c: AUBIER, a: rond(16, 30, 7) + rond(32, 30, 7) + rond(24, 18, 7), t: "M6 38c10 7 26 7 36 0", x: '<g stroke-width="1.5">' + '<path d="' + rond(16, 30, 3) + rond(32, 30, 3) + rond(24, 18, 3) + '"/></g>' },
    arroser: { c: ONDE, a: "M12 20h20v21H12z", t: "M32 27l10-11M39 12l6 6M12 25c-9 0-9 12 0 12M12 20c0-8 20-8 20 0M44 24v3M40 27v3" },
    ranger: { c: AUBIER, x: '<path d="' + rond(17, 16, 6) + '" fill="' + PAPIER + '"/><path d="M26 10h10v12H26z" fill="' + PAPIER + '"/>', a: "M7 22h34l-3 20H10z", t: "M9 29h30M10 36h28M18 22l1 20M30 22l-1 20" },
    aspirateur: { c: LUEUR, a: "M9 30h18l4 13H5z", t: "M31 4L19 30M12 35l-1 8M18 35v8M24 35l1 8", x: point(38, 40, 1.4) + point(42, 35, 1.4) + point(36, 33, 1.4) },
    gouter: { c: LUEUR, a: "M21 26h23c0 9-5 14-11.500 14S21 35 21 26z", b: "M3 23c0-5 4-8 8-8s8 3 8 8v15H3z", t: "M30 20c-2-3 2-4 0-7M37 20c-2-3 2-4 0-7M7 24h8M7 30h8" },
    machine: { c: ONDE, b: "M8 5h32v38H8z", a: rond(24, 28, 9.5), t: "M8 14h32M17 29c3-3 5 3 8 0s4-2 6 0", x: point(13, 9.5) + point(19, 9.5) },
    salle_de_bains: { c: ONDE, a: "M5 26h38c0 8-6 13-19 13S5 34 5 26z", t: "M24 26V16c0-6 9-6 9 0v2M19 12h10M20 39v5h8v-5", x: point(33, 22, 1.4) },
    cuisiner: { c: BRAISE, a: "M7 22h27v14a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z", t: "M34 27h11M14 16c-2-3 2-5 0-9M24 16c-2-3 2-5 0-9" },
    reparer: { c: LUM, a: "M23 7l11 9-4.500 5.500-11-9z", t: "M9 41L27 17M40 40L30 28", x: '<path d="M40 40l-6-7" stroke-width="7"/><path d="M30 28L22 18" stroke-width="2.5"/>' },
    courses: { c: PRE, x: '<path d="M29 19l6-13M34 19l6-9" stroke-width="2.5"/><path d="' + rond(20, 15, 4) + '" fill="' + PAPIER + '"/>', a: "M8 19h32l-3 23H11z", t: "M17 26c0 8 14 8 14 0" },
    marmite: { c: LUEUR, a: "M8 21h32v13c0 4-4 7-8 7H16c-4 0-8-3-8-7z", t: "M9 21c0-7 30-7 30 0M24 15v-4M8 27H3M40 27h5M20 7c-2-3 2-4 0-6M29 8c-2-3 2-4 0-6" },
    lessive: { c: ONDE, x: '<path d="M11 24c0-7 6-10 10-6c2-6 11-5 11 2c3 0 5 2 5 4z" fill="' + PAPIER + '"/>', a: "M6 24h36l-4 17H10z", t: "M15 30v5M22 30v5M29 30v5M36 30l-1 5" },
    conduire: { c: LUM, x: '<path d="' + rond(24, 24, 18) + rond(24, 24, 11.5) + '" fill="' + LUM + '" fill-rule="evenodd"/>', t: "M24 28v8M20 23l-7-2M28 23l7-2", b: rond(24, 24, 4) },
    papiers: { c: BRAISE, b: "M5 11h38v27H5z", t: "M5 11l19 15l19-15", a: rond(24, 31, 4) },
    draps: { c: ONDE, a: "M6 22l18-8l18 8l-18 8z", b: "M6 22v7l18 8l18-8v-7l-18 8zM6 29v7l18 8l18-8v-7l-18 8z" },
    gateau: { c: EGL, a: "M7 27h34v14H7z", b: "M7 27c0-6 34-6 34 0c-3 4-6 0-8.500 3c-3-3-5.500 1-8.500-1c-3 3-5.500-1-8.500 1c-3-2-5.500 0-8.500-3z", t: "M24 21v-8", x: '<path d="M24 6c2 2 2 5 0 6c-2-1-2-4 0-6z" fill="' + PAPIER + '" stroke-width="1.8"/>' },
    poulailler: { c: LUEUR, a: "M9 19h28l-5 14H15z", t: "M37 19l8-4M32 33l9 8M15 16l-2-7M22 16V7M29 16l3-8", b: rond(21, 39, 5) },
    poele: { c: BRAISE, b: "M11 14h26v27H11z", a: "M17 23h14v12H17z", t: "M24 14V5h10M14 41v4M34 41v4M11 19h26" },
    recoudre: { c: EGL, a: rond(17, 30, 12), t: "M27 27L43 5M43 5c-9 1-5 11-13 12", x: point(13.500, 27) + point(20.500, 27) + point(13.500, 33.500) + point(20.500, 33.500) },
    ampoule: { c: LUEUR, a: "M24 5a12 12 0 0 0-7 22v5h14v-5a12 12 0 0 0-7-22z", t: "M18 37h12M20 42h8M20 21l4 4l4-4" },
    repasser: { c: LUM, a: "M5 35c0-10 8-16 20-16h11l7 16z", t: "M20 19c0-9 16-9 16 0M4 40h40M12 31h6M22 31h6" },
    /* — moments partagés — */
    m_repas: { c: AUBIER, a: ovale(24, 27, 20, 12), b: rond(13, 26, 4.5) + rond(24, 20, 4) + rond(35, 26, 4.5) + rond(24, 33, 5), t: "M10 39v6M38 39v6" },
    m_histoire: { c: ONDE, a: "M5 27c6-3 13-3 19 0c6-3 13-3 19 0v15c-6-3-13-3-19 0c-6-3-13-3-19 0z", b: rond(15, 13, 6.5) + rond(32, 15, 5), t: "M24 27v15M10 32c3-1 6-1 9 0M29 32c3-1 6-1 9 0" },
    m_jeu: { c: BRAISE, b: "M5 20a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z", a: rond(37, 14, 5.5) + "M30 42c0-11 3-17 7-17s7 6 7 17z", x: point(11, 23, 2) + point(21, 23, 2) + point(16, 28.500, 2) + point(11, 34, 2) + point(21, 34, 2) },
    m_sortie: { c: PRE, a: "M8 8h13v15l14 6c4 2 7 5 7 10H8z", t: "M5 40h39M21 13h-6M21 19h-6M24 25l-5 3M30 28l-4 3" },
    /* — gestes — */
    oeil: { c: EAU, b: "M3 24c6-10 14-14 21-14s15 4 21 14c-6 10-14 14-21 14S9 34 3 24z", a: rond(24, 24, 7.5), x: point(24, 24, 2.8) },
    offrir: { c: EGL, t: "M24 44V24M24 36c-5 0-8-2-9-6M6 44c2-6 8-9 14-7M42 44c-2-6-8-9-14-7", a: petales(24, 15, 6.2, 4.3), b: rond(24, 15, 3) },
    reparation: { c: LUM, a: "M12 31c0-7 5-11 12-11s12 4 12 11s-5 9-12 9s-12-2-12-9z", t: "M3 20c5 0 9 3 11 7M45 20c-5 0-9 3-11 7M3 30c3 0 6 1 8 4M45 30c-3 0-6 1-8 4M19 28c2-2 5-3 8-2" },
    pousse: { c: PRE, t: "M24 44V25M13 44h22", a: "M24 27C12 27 7 19 7 10c10 0 17 6 17 17zM24 31c0-10 6-15 17-15c0 9-5 15-17 15z" },
    brassee: { c: AUBIER, a: "M5 15h38v7H5zM5 24h38v7H5zM9 33h30v7H9z", t: "M17 12c-3 10-3 20 0 30M31 12c3 10 3 20 0 30" },
    panier: { c: AUBIER, a: PANIER.a, t: PANIER.t },
    /* — Veillée — */
    pouce_haut: { c: PRE, a: POUCE.a, b: POUCE.b, t: POUCE.t },
    pouce_cote: { c: LUM, x: '<g transform="rotate(90 24 25)"><path d="' + POUCE.a + '" fill="' + LUM + '"/><path d="' + POUCE.b + '" fill="' + PAPIER + '"/><path d="' + POUCE.t + '"/></g>' },
    dos_carte: { c: PRE, b: "M9 7a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z", a: "M24 38c-6-2-10-6-8-10c-3-2-3-6 0-7c-2-3 0-6 3-6c0-4 3-6 5-6s5 2 5 6c3 0 5 3 3 6c3 1 3 5 0 7c2 4-2 8-8 10z", t: "M24 40V17" },
    plume: { c: ONDE, a: "M42 5C25 6 12 19 10 36l5 2C30 33 42 22 42 5z", t: "M5 45L31 15M20 27l8 1M25 21l7 0" },
    /* — outils et rail — */
    oreille: { c: "#E3B99A", a: "M17 41c-3-4-7-10-7-20c0-9 6-16 14-16s14 6 14 14c0 8-7 9-8 15c-1 6-4 10-8 10c-3 0-4-1-5-3z", t: "M18 20c0-5 3-8 7-8s6 3 6 6c0 5-6 5-6 10" },
    lune: { c: LUEUR, a: "M31 5a19 19 0 1 0 12 30a16 16 0 0 1-12-30z" },
    sablier: { c: LUEUR, a: "M16 41c0-6 8-7 8-12c0 5 8 6 8 12zM18 12h12l-6 8z", t: "M14 6c0 10 10 12 10 18c0 6-10 8-10 18M34 6c0 10-10 12-10 18c0 6 10 8 10 18M10 6h28M10 42h28" },
    vallee: { c: PRE, a: "M2 40C9 24 15 19 21 27C27 12 36 12 46 40z", t: "M27 44c-5-6 5-8 1-15", x: '<path d="' + rond(10, 11, 4.5) + '" fill="' + PAPIER + '"/>' },
    chantier: { c: AUBIER, t: "M10 45V5M38 45V5M22 45l5-13", a: "M5 15h38v5H5zM5 29h38v5H5z" },
    carnet: { c: PRE, a: "M11 6h25a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H11z", b: "M18 13h14v8H18z", t: "M13 12H6M13 20H6M13 28H6M13 36H6" },
    veillee: { c: BRAISE, a: "M24 33c-7 0-10-4-10-9c0-4 3-6 4-10c2 2 3 3 3 5c1-4 2-8 1-13c5 3 8 8 8 13c1-1 1-3 1-4c2 2 4 5 4 9c0 5-4 9-11 9z", t: "M7 44l34-9M41 44L7 35" },
    journal: { c: ONDE, a: "M8 7h26a5 5 0 0 1 5 5v30H13a5 5 0 0 1-5-5z", b: "M13 36h26v6H13a3 3 0 0 1 0-6z", t: "M27 7v13l3.500-3l3.500 3V7" },
    atelier: { c: AUBIER, a: "M3 19h42v6H3z", t: "M9 25v19M39 25v19M9 35h30M13 19v-7h9v7M30 19l7-11" },
    /* — signes divers — */
    etoile: { t: "M24 24V8M24 24l15-5M24 24l9 13M24 24l-9 13M24 24L9 19" },
    cairn: { c: LUM, a: ovale(24, 38, 13, 5.5) + ovale(25, 27, 9.5, 5) + ovale(23, 17, 6.5, 4.5) + ovale(24, 8.500, 4, 3.2) },
    croix: { t: "M12 12l24 24M36 12L12 36" },
    coche: { t: "M9 25l10 10L39 12" },
    plus: { t: "M24 9v30M9 24h30" },
    gauche: { t: "M30 8L14 24l16 16" },
    droite: { t: "M18 8l16 16l-16 16" },
    matin: { c: LUEUR, a: "M8 34a16 16 0 0 1 32 0z", t: "M3 34h42M24 8v5M8 16l3.500 3.500M40 16l-3.500 3.500" },
    soir: { c: LUEUR, a: "M30 8a17 17 0 1 0 11 27a14 14 0 0 1-11-27z" },
    hiver: { t: "M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19M19 9l5 4l5-4M19 39l5-4l5 4" },
    printemps: { c: PRE, t: "M24 45V22", a: "M24 24c-9 0-13-6-13-13c8 0 13 5 13 13zM24 24c0-9 4-15 13-15c0 9-5 15-13 15z" },
    ete: { c: LUEUR, a: rond(24, 24, 10), t: "M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.500 3.500M34.500 34.500L38 38M10 38l3.500-3.500M34.500 13.500L38 10" },
    automne: { c: "#C7772E", a: "M24 40c-8-2-13-7-11-13c-4-2-4-8 0-9c-2-4 0-8 4-8c0-4 4-6 7-6s7 2 7 6c4 0 6 4 4 8c4 1 4 7 0 9c2 6-3 11-11 13z", t: "M24 45V18" },
    voix: { c: ONDE, a: "M18 6h12v22a6 6 0 0 1-12 0z", t: "M11 24c0 16 26 16 26 0M24 37v7M16 44h16" },
    page: { c: PAPIER, b: "M10 5h20l8 8v30H10z", t: "M30 5v8h8M16 21h16M16 28h16M16 35h10" },
    maison: { c: TERRE, a: "M9 22h30v21H9z", t: "M4 24L24 6l20 18M20 43V31h8v12" },
    tiroir: { c: AUBIER, a: "M6 10h36v28H6z", t: "M6 24h36M20 17h8M20 31h8" },
    mur: { c: PAPIER, b: "M8 8h32v26H8z", t: "M24 8V3M14 27l6-8l5 6l4-4l6 6M6 44h36" }
  };
  ["petite", "moyenne", "grande"].forEach(function (nom, i) {
    var k = [0.52, 0.76, 1][i];
    P["buche_" + nom] = { x: '<g transform="translate(24 ' + (44 - 20 * k) + ") scale(" + k + ') translate(-24 -24)">' + RONDIN + "</g>" };
    P["panier_" + ["petit", "bon", "grand"][i]] = { x: '<g transform="translate(24 44) scale(' + k + ') translate(-24 -41)"><path d="' + PANIER.a + '" fill="' + AUBIER + '"/><path d="' + PANIER.t + '"/></g>' };
  });
  Q.connus = Object.keys(P);

  /* Contenu d'un pictogramme, sans balise svg (pour l'inclure dans une autre figure). */
  Q.trace = function (id) {
    var q = P[id] || P.etoile, s = "";
    if (q.x && !q.a && !q.b && !q.t) return q.x;
    var apres = q === P.ranger || q === P.courses || q === P.lessive || q === P.lave_vaisselle || q === P.vallee;
    if (q.x && apres) s += q.x;
    if (q.a) s += '<path d="' + q.a + '" fill="' + (q.c || LUM) + '"/>';
    if (q.b) s += '<path d="' + q.b + '" fill="' + PAPIER + '"/>';
    if (q.t) s += '<path d="' + q.t + '"/>';
    if (q.x && !apres) s += q.x;
    return s;
  };
  Q.picto = function (id, classe) {
    return '<svg class="picto' + (classe ? " " + classe : "") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g fill="none" stroke="' + BROU +
      '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' + Q.trace(id) + "</g></svg>";
  };
  Q.existe = function (id) { return !!P[id]; };

  /* ------------------------------------------------------------------ */
  /* Médaillons (§ 6.5) : disque à la couleur du ruban, cerné, marqué.   */
  /* etats : { choisi, bras, absent, gardien }                           */
  /* ------------------------------------------------------------------ */
  Q.medaillon = function (h, etats, classe) {
    etats = etats || {};
    var m = D.marques[h.marque] || D.marques.rond_ouvert;
    var encre = D.rubansClairs.indexOf(h.ruban) >= 0 ? ENCRE : PAPIER;
    var s = '<svg class="medaillon' + (classe ? " " + classe : "") + (etats.absent ? " est-absent" : "") + '" viewBox="-8 -8 64 64" aria-hidden="true" focusable="false">';
    if (etats.bras) {
      s += '<g fill="none" stroke="' + BROU + '" stroke-width="2.5" stroke-linecap="round">' +
        '<path d="M-1 20c-7 8-5 22 6 27M49 20c7 8 5 22-6 27" stroke="#6E4520" stroke-width="4.5"/>' +
        '<g fill="' + AUBIER + '" stroke-width="1.8"><rect x="6" y="42" width="36" height="6.500" rx="3.200"/><rect x="9" y="47.500" width="30" height="6" rx="3"/><rect x="11" y="36.500" width="26" height="6" rx="3"/></g></g>';
    }
    s += '<circle cx="24" cy="24" r="22" fill="' + h.ruban + '" stroke="' + BROU + '" stroke-width="' + (etats.choisi ? 4 : 2.2) + '"/>';
    s += '<g fill="none" stroke="' + encre + '" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" transform="translate(24 24) scale(.78) translate(-24 -24)"><path d="' + m.d + '"/>' +
      (m.point ? '<circle cx="' + m.point[0] + '" cy="' + m.point[1] + '" r="2.4" fill="' + encre + '" stroke="none"/>' : "") + "</g>";
    if (etats.absent) {
      s += '<g stroke="' + PAPIER + '" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M8 14L34 44M16 6L42 36M4 26L22 46M27 3L45 24"/></g>';
    }
    if (etats.gardien) {
      s += '<g transform="translate(34 -9) scale(.46)" stroke="' + BROU + '" stroke-width="4" stroke-linejoin="round"><circle cx="24" cy="26" r="25" fill="' + PAPIER + '" stroke-width="3.500"/>' +
        '<path d="' + P.braise.a + '" fill="' + BRAISE + '"/></g>';
    }
    return s + "</svg>";
  };

  racine.FQPictos = Q;
})(typeof window !== "undefined" ? window : globalThis);
