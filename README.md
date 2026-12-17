# A voté — présidentielle 2027

Questionnaire en ligne pour comparer ses opinions aux positions des candidats à l'élection présidentielle française de 2027. Pour chaque sujet, on se situe entre deux propositions neutres ; le résultat classe les candidats par score de proximité.

## Contenu

| Fichier | Rôle |
|---|---|
| `candidats_presidentielle_2027.csv` | Liste des candidats et liens vers leurs sites de campagne |
| `SYNTHESE.md` | Synthèse des thèmes de campagne, candidat par candidat, avec les sources |
| `donnees/questions.json` | Les 11 thèmes et 52 questions |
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

Le calcul s'inspire des outils d'aide au vote de référence (Wahl-O-Mat, smartvote, Kieskompas) et de la recherche sur leurs algorithmes. Il est détaillé dans la page « Méthode » de l'application et dans `app/score.js`.

- **Accord sur un sujet.** Distance « city-block » : 100 % si la réponse et la position du candidat sont identiques, 75 % à un cran, jusqu'à 0 % quand elles sont opposées.
- **Pondération.** Chaque sujet peut être secondaire (×0,5), normal, important (×2) ou ligne rouge (×3). Chaque thème peut être ignoré, secondaire, normal ou prioritaire, avec une option pour que chaque thème pèse autant quel que soit son nombre de sujets.
- **Lignes rouges.** Veto non compensatoire, comme dans la méthode ELECTRE : un candidat qui défend la proposition opposée sur un sujet « ligne rouge » est signalé et peut être mis à part.
- **Position inconnue.** Elle compte pour 50 %, ce qui reste neutre. La couverture (part des réponses où la position est connue) et la fourchette du score (pire et meilleur cas) rendent l'incertitude visible. En dessous de 40 % de couverture, le candidat est présenté à part.
- **Robustesse.** 2000 simulations de Monte-Carlo, reproductibles, donnent la probabilité que chaque candidat soit le plus proche, compte tenu des positions inconnues ou déduites. Le premier est aussi recalculé avec la distance euclidienne, avec le modèle directionnel et sans les positions déduites.
- **Carte politique.** Deux axes, économie (gauche–droite) et société (progressiste–conservateur), calculés à partir des questions qui portent les champs `axe` et `sens` dans `donnees/questions.json`.
- **Positions déduites.** On peut les exclure du calcul depuis la page des résultats.

## Licence

- Code (application, scripts, tests) : licence MIT, voir [`LICENSE`](LICENSE).
- Données et textes (`donnees/`, CSV, synthèse) : [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) d'Etalab, voir [`LICENCE-DONNEES.md`](LICENCE-DONNEES.md). Les extraits de programmes cités restent la propriété de leurs auteurs.

A voté est un outil indépendant, sans lien avec les candidats ni les partis.

---

Imaginé à Nantes par DrixLab - Développé par Claude dans les nuages
