/* Point d'entrée de `node --test tests/` : depuis Node 22, un dossier passé à
   --test est résolu comme un module ; ce fichier charge donc les tests du
   moteur. (Le test de parcours, lui, se lance à part : `node tests/parcours.js`.) */
require('./engine.test.js');
