/* Rendu sans navigateur : chaque écran, à chaque pas du Récit, produit du HTML sans « undefined » ni « NaN ».
   (Le parcours dans un vrai navigateur est dans tests/parcours.js.) */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

test('chaque écran se dessine à chacun des 35 pas, sans « undefined » ni « NaN »', () => {
  const g = globalThis;
  g.window = g; g.addEventListener = () => {}; g.localStorage = undefined;
  g.document = { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; } };
  const vraiIntervalle = g.setInterval; g.setInterval = () => 0;
  for (const f of ['data', 'engine', 'icons', 'app', 'ecrans', 'registres', 'conseil']) require('../js/' + f + '.js');
  g.setInterval = vraiIntervalle;
  const A = g.FQ3App, E = g.FQ3Engine, D = g.FQ3Data;
  const fautes = [];
  for (let p = 1; p <= D.RECIT.length; p++) {
    A.etat = D.RECIT[p - 1].voile === 'pause' ? E.etatDuPasAvant(p, 'pause_fermer') : E.etatAuPas(p);
    A.pas = p; A.acteur = D.RECIT[p - 1].membre || 'samia';
    for (const mode of ['recit', 'libre']) {
      A.mode = mode;
      for (const e of Object.keys(A.ECRANS)) {
        A.ui = { f: {}, code: true }; A.ecran = e;
        const volets = e === 'adultes' ? ['reglages', 'presence', 'socle', 'dire', 'effacement', 'roue', 'liege'] : [null];
        for (const v of volets) {
          A.ui.volet = v;
          const h = A.ecrans[e](A.etat) + A.voiles.map((x) => x(A.etat)).join('');
          assert.ok(h.length > 40, `pas ${p}, écran ${e} : vide`);
          const i = h.search(/undefined|NaN|\[object/);
          if (i !== -1) fautes.push(`pas ${p} (${mode}), écran ${e}${v ? '/' + v : ''} : …${h.slice(Math.max(0, i - 90), i + 30)}…`);
        }
      }
    }
  }
  assert.deepEqual(fautes, []);
  /* Aucune étoile, aucun point, aucun total par personne : le vocabulaire interdit n'apparaît dans aucun écran. */
  A.mode = 'libre'; A.etat = E.etatAuPas(23); A.ui = { f: {}, code: true };
  const tout = Object.keys(A.ECRANS).map((e) => { A.ecran = e; return A.ecrans[e](A.etat); }).join(' ').replace(/<[^>]+>/g, ' ');
  assert.equal(/étoile|\bpoints?\b|classement|score|%/i.test(tout), false, 'ni étoile, ni points, ni classement, ni pourcentage');
});
