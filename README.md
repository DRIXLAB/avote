# A voté — présidentielle 2027

Questionnaire en ligne pour comparer ses opinions aux positions des candidats à l'élection présidentielle française de 2027. Pour chaque sujet, on se situe entre deux propositions neutres ; le résultat classe les candidats par score de proximité.

## Contenu

| Fichier | Rôle |
|---|---|
| `candidats_presidentielle_2027.csv` | Liste des candidats et liens vers leurs sites de campagne |
| `SYNTHESE.md` | Synthèse des thèmes de campagne, candidat par candidat, avec les sources |
| `donnees/questions.json` | Les 11 thèmes et 50 questions |
| `donnees/candidats/*.json` | Un fichier par candidat : résumé et positions, chacune avec son statut, sa source et une note |
| `donnees/LISEZMOI.md` | Guide pour mettre à jour les données au fil de la campagne |
| `donnees/journal.md` | Historique des mises à jour |
| `scripts/construire.js` | Vérifie les données et génère `app/data.js` |
| `app/` | Application web (HTML, CSS et JavaScript, sans dépendance) |
| `app/score.js` | Calcul de proximité |
| `tests/donnees.test.js` | Vérifie les données, la neutralité des questions et le calcul |

## Utiliser l'application

Ouvrir `app/index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server -d app 8000
```

puis aller sur http://localhost:8000.

## Mettre à jour les données

Modifier les fichiers de `donnees/` (voir `donnees/LISEZMOI.md`), puis :

```bash
node scripts/construire.js
```

```bash
node tests/donnees.test.js
```

`app/data.js` est généré : ne pas le modifier à la main.

## Calcul du score

- **Accord sur un sujet.** Il vaut 100 % quand la réponse et la position du candidat sont identiques, et 0 % quand elles sont opposées.
- **Position inconnue.** Elle compte pour 50 %, ce qui reste neutre : un candidat peu documenté n'est ni avantagé ni pénalisé.
- **Couverture.** C'est la part des réponses pour lesquelles la position du candidat est connue. En dessous de 40 %, le candidat est présenté à part, hors classement.
- **Positions déduites.** On peut les exclure du calcul depuis la page des résultats.
