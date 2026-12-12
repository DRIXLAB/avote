# avote — présidentielle 2027

Questionnaire en ligne pour comparer ses opinions aux positions des candidats à l'élection présidentielle française de 2027.

## Contenu

| Fichier | Rôle |
|---|---|
| `candidats_presidentielle_2027.csv` | Liste des candidats et liens vers leurs sites de campagne |
| `SYNTHESE.md` | Synthèse des thèmes de campagne, candidat par candidat, avec les sources |
| `app/` | Application web (HTML, CSS et JavaScript, sans dépendance ni étape de build) |
| `app/data.js` | Questions et positions des candidats (sourcées ou déduites) |
| `app/score.js` | Calcul de proximité |
| `tests/donnees.test.js` | Vérifie la cohérence des données et le calcul |

## Utiliser l'application

Ouvrir `app/index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server -d app 8000
```

puis aller sur http://localhost:8000.

## Tester

```bash
node tests/donnees.test.js
```

## Mettre à jour les positions

Les positions sont dans `app/data.js`, sur une échelle de −2 (pas du tout d'accord) à 2 (tout à fait d'accord). Une question absente de `pos` est une position inconnue. Ajouter l'identifiant de la question à `deduit` quand la position ne vient pas d'une source 2027. Mettre à jour `SYNTHESE.md` et `miseAJour` en même temps.
