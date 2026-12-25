/* Point d'entrée de « node --test tests/ » : avec Node 22, un dossier passé à
 * --test est résolu comme un module, donc comme ce fichier. Le test de parcours
 * (Playwright) se lance à part : node tests/parcours.js
 */
require("./engine.test.js");
