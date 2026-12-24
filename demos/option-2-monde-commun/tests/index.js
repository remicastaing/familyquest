/* Point d'entrée de `node --test tests/` : avec Node 22, un dossier passé à
   --test est chargé comme un module ; ce fichier renvoie aux tests du moteur.
   (Le test de parcours, tests/parcours.js, se lance à part : il demande Playwright.) */
require("./engine.test.js");
