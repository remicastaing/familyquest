# Lancer l'équipe d'agents

À faire sur votre machine, dans un terminal : Agent Teams ne fonctionne pas dans
une session cloud. L'activation est déjà dans `.claude/settings.json`.

## Avant de commencer
```bash
claude update
```
```bash
tmux new -s fq
```
Puis, dans tmux, depuis le dossier du dépôt :
```bash
claude
```
tmux est facultatif : sans lui, les coéquipiers partagent le même terminal.
Les demandes d'autorisation des coéquipiers s'affichent dans la session
principale : restez à proximité pendant les premières minutes.

## Texte 1 — Concevoir et débattre
> Crée une équipe d'agents de cinq coéquipiers nommés equipage, village, conseil,
> tableau et critique. Utilise Sonnet pour chacun.
>
> Chacun lit d'abord prototypes/CAHIER-DES-CHARGES.md,
> prototypes/commun/scenario.js, docs/recherche/cadre-theorique.md et le BRIEF.md
> de son dossier : prototypes/a-equipage, b-village, c-conseil, d-tableau et
> critique. Chacun n'écrit que dans son dossier.
>
> Étape 1 : les quatre premiers écrivent leur CONCEPTION.md. Étape 2, quand les
> quatre sont prêts : le critique mène le débat selon son brief, par messages
> directs, et le consigne dans DEBAT.md ; chacun met ensuite à jour sa
> CONCEPTION.md.
>
> Toi, tu coordonnes sans rédiger à leur place. Personne n'écrit de code. À la
> fin, fais un commit, présente-moi chaque option en cinq lignes avec les
> désaccords restants, puis arrête-toi : je valide avant le développement.

## Votre validation
Lisez les quatre `CONCEPTION.md` et `critique/DEBAT.md`. C'est le moment le moins
cher pour corriger ou écarter une option : le développement consomme l'essentiel
des tokens.

## Texte 2 — Développer et évaluer
Utilisable dans la même session ou dans une nouvelle : tout l'état utile est dans
les fichiers. Ajoutez vos corrections à la fin.

> Avec une équipe d'agents de cinq coéquipiers nommés equipage, village, conseil,
> tableau et critique (réutilise-les s'ils existent encore, sinon crée-les avec
> Sonnet), développe les prototypes validés.
>
> Chacun lit prototypes/CAHIER-DES-CHARGES.md, prototypes/commun/scenario.js, le
> BRIEF.md de son dossier et les CONCEPTION.md. Chacun n'écrit que dans son
> dossier. Étape 1 : les quatre premiers développent leur prototype jusqu'à
> remplir le §7 du cahier des charges. Étape 2 : le critique essaie chaque
> prototype, signale les défauts à son auteur, qui les corrige, puis écrit
> EVALUATION.md.
>
> Toi, attends qu'ils aient fini, vérifie toi-même que chaque prototype va
> jusqu'au dimanche, puis écris prototypes/COMPARAISON.md et fais un commit.
>
> Mes corrections :

## Essayer sur la tablette
Sur l'ordinateur, depuis le dossier du dépôt :
```bash
python3 -m http.server 8000 --directory prototypes
```
Sur la tablette, connectée au même Wi-Fi, ouvrez
`http://<adresse IP de l'ordinateur>:8000/a-equipage/` (puis `b-village`,
`c-conseil`, `d-tableau`). Ctrl+C arrête le serveur.
