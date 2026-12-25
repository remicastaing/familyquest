/* Le Comptoir — démarrage : tous les écrans sont inscrits, on ouvre. */
(function (racine) {
  'use strict';
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', racine.CU.demarrer); }
  else { racine.CU.demarrer(); }
})(typeof globalThis !== 'undefined' ? globalThis : this);
