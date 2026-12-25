/* Le Compagnonnage — la régie du démonstrateur (contrat commun, § 4).
 * Barre fixée en bas, distincte du produit : étiquette, date simulée, Récit / Libre,
 * Précédent / Suivant et numéro du pas, « Aller à… », Jour et Semaine suivants en
 * mode Libre, Réinitialiser. La légende du pas s'affiche juste au-dessus.
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE, A = racine.FQ_APP, esc = racine.FQ_DESSINS.esc;
  var st = A.st, ui = A.ui;

  function choixAllerA(id) {
    var garnier = st.famille === "garnier";
    return '<label class="regie-aller"><span class="regie-cache">Aller à…</span><select id="' + id + '" data-r="aller-a">' +
      '<option value="">Aller à…</option>' +
      D.ALLER_A.filter(function (a) { return garnier || a.pas === 1; }).map(function (a) {
        return '<option value="' + a.pas + '">' + esc(a.nom) + "</option>";
      }).join("") + "</select></label>";
  }
  function legende() {
    var el = document.getElementById("legende");
    if (st.mode !== "recit" || ui.legendeFermee || ui.regieRepliee) { el.hidden = true; el.innerHTML = ""; return; }
    var p = D.RECIT[st.pas - 1];
    var texte = esc(p.legende).replace(/«[^»]*»/g, function (r) { return '<span class="legende-replique">' + r + "</span>"; });
    el.hidden = false;
    el.innerHTML = '<p><span class="legende-pas">Pas ' + st.pas + "</span> " + texte + "</p>" +
      '<button type="button" class="legende-fermer" data-r="fermer-legende" aria-label="Fermer la légende">×</button>';
  }
  function panneau() {
    var el = document.getElementById("regie-panneau");
    if (!ui.panneau || ui.regieRepliee) { el.hidden = true; el.innerHTML = ""; return; }
    var h = "";
    if (ui.panneau === "reinit") {
      h = '<p class="regie-panneau-titre">Réinitialiser le démonstrateur</p>' +
        '<button type="button" class="regie-btn regie-btn--large" data-r="famille" data-famille="garnier">Les Garnier, depuis J0<small>Le récit complet, 35 pas, et le mode Libre</small></button>' +
        '<button type="button" class="regie-btn regie-btn--large" data-r="famille" data-famille="lefevre">Les Lefèvre, mode Libre<small>Cinq personnes, seuil de trois épaules, fin de leur J0</small></button>' +
        '<button type="button" class="regie-btn" data-r="panneau" data-panneau="">Annuler</button>';
    } else {
      h = '<p class="regie-panneau-titre">Démonstrateur — famille fictive</p>' +
        '<p class="regie-panneau-date">' + esc(E.dateFr(st.etat.date)) + "</p>" + choixAllerA("aller-a-panneau") +
        '<button type="button" class="regie-btn" data-r="panneau" data-panneau="reinit">Réinitialiser</button>' +
        '<button type="button" class="regie-btn" data-r="replier">Replier la régie</button>' +
        '<button type="button" class="regie-btn" data-r="panneau" data-panneau="">Fermer</button>';
    }
    el.hidden = false;
    el.innerHTML = h;
  }
  function rendre() {
    var el = document.getElementById("regie"), pastille = document.getElementById("regie-pastille");
    el.hidden = ui.regieRepliee; pastille.hidden = !ui.regieRepliee;
    document.body.classList.toggle("regie-repliee", ui.regieRepliee);
    var recit = st.mode === "recit", n = D.RECIT.length, h = "";
    h += '<div class="regie-info"><span class="regie-etiquette">Démonstrateur — famille fictive</span>' +
      '<span class="regie-date">' + esc(E.dateFr(st.etat.date)) + "</span></div>";
    h += '<div class="regie-commandes">';
    h += '<span class="regie-mode" role="group" aria-label="Mode">' +
      '<button type="button" data-r="mode" data-mode="recit" aria-pressed="' + recit + '">Récit</button>' +
      '<button type="button" data-r="mode" data-mode="libre" aria-pressed="' + !recit + '">Libre</button></span>';
    if (recit) {
      h += '<button type="button" class="regie-btn" data-r="pas" data-delta="-1"' + (st.pas <= 1 ? " disabled" : "") +
        ' aria-label="Pas précédent">◀<span class="regie-mot"> Précédent</span></button>' +
        '<span class="regie-pas" aria-label="Pas ' + st.pas + " sur " + n + '">' + st.pas + " / " + n + "</span>" +
        '<button type="button" class="regie-btn regie-btn--suivant" data-r="pas" data-delta="1"' + (st.pas >= n ? " disabled" : "") +
        ' aria-label="Pas suivant"><span class="regie-mot">Suivant </span>▶</button>';
    } else {
      h += '<button type="button" class="regie-btn" data-r="jour">Jour suivant</button>' +
        '<button type="button" class="regie-btn" data-r="semaine">Semaine suivante</button>';
    }
    h += '<span class="regie-large">' + choixAllerA("aller-a-barre") +
      '<button type="button" class="regie-btn" data-r="panneau" data-panneau="reinit">Réinitialiser</button>' +
      '<button type="button" class="regie-btn regie-btn--replier" data-r="replier" aria-label="Replier la régie">▾</button></span>';
    h += '<button type="button" class="regie-btn regie-etroit" data-r="panneau" data-panneau="plus" aria-label="Aller à, réinitialiser, replier">⋯</button>';
    h += "</div>";
    el.innerHTML = h;
    legende(); panneau();
  }

  function surClic(ev) {
    var el = ev.target.closest ? ev.target.closest("[data-r]") : null;
    if (!el || el.tagName === "SELECT") return;
    var r = el.getAttribute("data-r");
    if (r === "mode") A.changerMode(el.getAttribute("data-mode"));
    else if (r === "pas") A.allerAuPas(st.pas + (+el.getAttribute("data-delta")), "recit");
    else if (r === "jour") A.emettre({ type: "jour_suivant" });
    else if (r === "semaine") A.semaineSuivante();
    else if (r === "fermer-legende") { ui.legendeFermee = true; rendre(); }
    else if (r === "replier") { ui.regieRepliee = true; ui.panneau = null; rendre(); }
    else if (r === "deplier") { ui.regieRepliee = false; rendre(); }
    else if (r === "panneau") { var p = el.getAttribute("data-panneau"); ui.panneau = ui.panneau === p ? null : (p || null); rendre(); }
    else if (r === "famille") { A.oublier(); ui.panneau = null; A.chargerFamille(el.getAttribute("data-famille")); }
  }
  function surChoix(ev) {
    if (!ev.target.getAttribute || ev.target.getAttribute("data-r") !== "aller-a" || !ev.target.value) return;
    ui.panneau = null;
    if (st.famille !== "garnier") A.chargerFamille(st.famille);
    else A.allerAuPas(+ev.target.value, st.mode);       // en Libre, on repart de cet état (§ 8)
  }
  document.addEventListener("click", surClic);
  document.addEventListener("change", surChoix);

  racine.FQ_REGIE = { rendre: rendre };
})(window);
