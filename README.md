# A voté — présidentielle 2027

**Un questionnaire pour comparer ses opinions aux programmes des candidats à l'élection présidentielle française de 2027.**

**Essayer : https://drixlab.github.io/avote/**

Sur chaque sujet, on se situe entre deux propositions rédigées de façon neutre, sans nom de candidat ni de parti. A voté classe ensuite les candidats par proximité, montre le détail sujet par sujet avec les sources, et dit si le résultat est solide ou serré.

![Une question du questionnaire : le titre « Salaire minimum », le contexte du sujet avec les arguments de chaque camp, puis l'étape 1, l'importance du sujet (secondaire, normal, important, ligne rouge), et l'étape 2, le choix entre les propositions A et B sur une échelle en cinq points.](docs/capture-questionnaire-2026-12.png)

> Données arrêtées au **1er janvier 2027** : 38 candidats, 54 questions réparties en 11 thèmes, 830 positions dont 578 sourcées.
> A voté est un outil indépendant, sans lien avec les candidats ni les partis. **Son résultat est une aide à la réflexion, en aucun cas une consigne de vote** : il mesure une proximité d'idées sur une sélection de sujets, sans tenir compte de la personnalité, de l'expérience ou de la crédibilité des candidats. Le site le rappelle sur l'accueil, en tête des résultats, sur la page Méthode et dans le pied de page.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Utiliser l'application](#utiliser-lapplication)
- [D'où viennent les données](#doù-viennent-les-données)
- [Calcul du score](#calcul-du-score)
- [Neutralité](#neutralité)
- [Structure du dépôt](#structure-du-dépôt)
- [Mettre à jour les données](#mettre-à-jour-les-données)
- [Contribuer](#contribuer)
- [Limites](#limites)
- [Confidentialité](#confidentialité)
- [Licence](#licence)

## Fonctionnalités

- **Confidentialité** : aucune donnée collectée, rien n'est envoyé, les réponses restent sur l'appareil.
- **54 sujets en 11 thèmes** : travail et retraites, impôts, industrie, logement et énergie, santé et éducation, immigration, sécurité et justice, société, Europe et défense, environnement, institutions.
- **« Comprendre le sujet »** sous chaque question : la situation actuelle (loi en vigueur, chiffres publics) et l'argument principal de chaque camp, en phrases de longueur comparable.
- **Échelle en cinq points** entre les propositions A et B ; on peut passer un sujet.
- **Pondération** : pour chaque sujet, on indique d'abord son importance (secondaire, normal, important ou « ligne rouge », sans choix présélectionné), puis on choisit entre A et B ; chaque thème peut être ignoré, secondaire, normal ou prioritaire.
- **Résultats détaillés** : score, fourchette, couverture et fiabilité pour chaque candidat ; accord thème par thème et sujet par sujet, avec le lien vers la source de chaque position.
- **Test de robustesse** : probabilité que chaque candidat soit le plus proche, et vérification avec deux autres méthodes de calcul.
- **Carte politique** sur deux axes : économie (plus d'État – plus de marché) et société (progressiste–conservateur).
- **Utilisable au clavier** (touches 1 à 5, flèches) et pensé pour les lecteurs d'écran ; adapté au mobile ; thème sombre automatique.
- **Sans serveur ni dépendance** : HTML, CSS et JavaScript, rien à installer pour l'utiliser.

## Utiliser l'application

Ouvrir `docs/index.html` dans un navigateur suffit. Pour la servir localement :

```bash
python3 -m http.server -d docs 8000
```

puis aller sur http://localhost:8000.

Le site est publié sur GitHub Pages depuis le dossier `docs/` de la branche `main` : **https://drixlab.github.io/avote/**. Chaque push sur `main` met le site à jour ; pensez à régénérer `docs/data.js` avant de pousser. Le contenu de `docs/` peut aussi être copié tel quel sur n'importe quel hébergement de fichiers statiques : aucune étape de construction n'est nécessaire côté serveur.

## D'où viennent les données

Les positions des candidats ont été relevées :

1. d'abord sur leurs **sites de campagne** et ceux de leurs partis (programmes, pages de mesures, discours) ;
2. dans les **citations de programmes** publiées par [Hémicycle](https://hemicycle-france.fr/presidentielle-2027/programmes) et [votons-2027.fr](https://votons-2027.fr/), vérifiées sur les documents d'origine quand ils étaient accessibles ;
3. dans la **presse nationale** quand un site ne disait rien.

Chaque position a un statut :

| Statut | Sens |
|---|---|
| **sourcée** | trouvée dans un programme, sur un site ou dans une déclaration ; le lien est donné dans les résultats |
| **déduite** | tirée de la ligne constante du parti, de votes ou d'un programme antérieur, faute de source 2027 ; on peut l'exclure du calcul |
| **inconnue** | rien de fiable trouvé ; compte pour 50 % (neutre) |

La liste des candidats suit le [recensement des candidatures déclarées d'Hémicycle](https://hemicycle-france.fr/presidentielle-2027/candidats-declares), en tenant compte des retraits annoncés depuis. La liste officielle sera arrêtée par le Conseil constitutionnel après la clôture des parrainages, le 12 mars 2027.

Le détail des recherches, candidat par candidat, est dans [`SYNTHESE.md`](SYNTHESE.md) ; l'historique des mises à jour dans [`donnees/journal.md`](donnees/journal.md).

## Calcul du score

Le calcul s'inspire des outils d'aide au vote de référence (Wahl-O-Mat en Allemagne, smartvote en Suisse, Kieskompas aux Pays-Bas) et de la recherche sur leurs algorithmes. Il est expliqué en détail dans la page « Méthode » de l'application ; le code est dans [`docs/score.js`](docs/score.js).

- **Accord sur un sujet.** Distance « city-block » : 100 % si la réponse et la position du candidat sont identiques, 75 % à un cran d'écart, jusqu'à 0 % quand elles sont opposées.
- **Pondération.** Sujet secondaire ×0,5, normal ×1, important ×2, ligne rouge ×3 ; poids par thème, avec une option pour que chaque thème pèse autant quel que soit son nombre de sujets.
- **Lignes rouges.** Veto non compensatoire, comme dans la méthode ELECTRE : un candidat qui défend la proposition opposée sur un sujet « ligne rouge » est signalé et peut être mis à part.
- **Positions inconnues.** Elles comptent pour 50 %, ce qui ne favorise ni ne pénalise personne. La couverture (part des réponses où la position est connue) et la fourchette (pire et meilleur cas) rendent l'incertitude visible. Sous 40 % de couverture, le candidat est présenté à part.
- **Robustesse.** 2 000 simulations de Monte-Carlo, reproductibles, estiment la probabilité que chaque candidat soit le plus proche. Le premier est aussi recalculé avec la distance euclidienne, avec le modèle directionnel et sans les positions déduites.
- **Carte politique.** Moyenne des positions sur les questions marquées `axe: "eco"` ou `axe: "soc"` dans `donnees/questions.json`. Les deux axes sont indépendants, et la carte ne sert pas au score.

## Neutralité

- Les propositions ne citent ni candidat, ni parti, ni mesure emblématique ; un test le vérifie automatiquement.
- Les deux propositions d'une question, comme les deux arguments du contexte, ont une longueur comparable ; un test le vérifie aussi.
- Le côté où s'affiche chaque proposition (gauche ou droite de l'écran) est tiré au sort pour chaque visiteur.
- Les candidats sans programme publié restent dans la liste, avec un score neutre, dans une rubrique à part « Positions trop peu connues pour être classés ».

## Structure du dépôt

| Chemin | Rôle |
|---|---|
| `docs/` | Site publié sur GitHub Pages : `index.html`, `style.css`, `app.js` (interface), `score.js` (calcul), `polices/` (police hébergée sur le site), capture d’écran du README |
| `docs/data.js` | Données publiées, **générées** par `scripts/construire.js` : ne pas modifier à la main |
| `donnees/questions.json` | Thèmes et questions, avec contexte et arguments |
| `donnees/candidats/*.json` | Un fichier par candidat : identité, résumé, positions avec statut, source, note et date |
| `donnees/archives/` | Candidats retirés (non publiés) |
| `donnees/LISEZMOI.md` | Guide détaillé de mise à jour des données |
| `donnees/journal.md` | Historique des mises à jour |
| `scripts/construire.js` | Vérifie les données et génère `docs/data.js` |
| `tests/donnees.test.js` | Vérifie les données, la neutralité des questions et le calcul |
| `candidats_presidentielle_2027.csv` | Liste des candidats et de leurs sites de campagne |
| `SYNTHESE.md` | Synthèse des recherches, candidat par candidat, avec les sources |

## Mettre à jour les données

Les données sont mises à jour automatiquement **chaque vendredi vers 21 h** (heure de Paris) : liste des candidats, programmes (sites de campagne en priorité, puis autres sources), questions et thèmes. Chaque passe est consignée dans [`donnees/journal.md`](donnees/journal.md).

Il faut [Node.js](https://nodejs.org/) 18 ou plus récent, sans aucune dépendance à installer.

1. Modifier les fichiers de `donnees/` (le format est décrit dans [`donnees/LISEZMOI.md`](donnees/LISEZMOI.md)).
2. Régénérer `docs/data.js` ; le script refuse les données incohérentes et indique le fichier en cause :
   ```bash
   node scripts/construire.js
   ```
3. Lancer les tests :
   ```bash
   node tests/donnees.test.js
   ```
4. Noter le changement dans `donnees/journal.md`, puis committer ensemble les JSON modifiés et `docs/data.js`.

Pour vérifier seulement que `docs/data.js` est à jour (en intégration continue, par exemple) :

```bash
node scripts/construire.js --verifier
```

## Contribuer

Les corrections sont bienvenues, en particulier :

- **une position erronée ou manquante** : ouvrir une issue ou une pull request en indiquant le candidat, la question et **une source vérifiable** (programme, site de campagne, déclaration publique, article de presse) ;
- **un fait ou un chiffre dépassé** dans le contexte d'une question ;
- **une formulation jugée orientée** : expliquer en quoi, et proposer une alternative ;
- **une candidature déclarée ou retirée**, avec sa source.

Une position n'est marquée « sourcée » que si elle s'appuie sur une source publique datée de la campagne 2027. Merci de suivre la procédure de [mise à jour des données](#mettre-à-jour-les-données) et de vérifier que les tests passent.

## Limites

- Les programmes évoluent jusqu'au scrutin, et plusieurs n'étaient pas encore publiés en entier à la date du relevé.
- Résumer un programme en 54 sujets simplifie forcément ; le choix des sujets influe sur le résultat.
- Les questions et les thèmes s'appuient uniquement sur les programmes des candidats : ils ne prennent pas en compte les solutions alternatives qui pourraient être proposées par ailleurs (associations, chercheurs, citoyens…).
- Certaines positions sont déduites de la ligne d'un parti ; elles sont signalées et peuvent être exclues du calcul.
- Une erreur de relevé reste possible : chaque position renvoie à sa source pour qu'on puisse la vérifier.

## Confidentialité

A voté ne collecte aucune donnée. Tout se passe dans le navigateur, y compris le calcul des scores :

- **aucun envoi** : les réponses ne sont transmises à aucun serveur. La page déclare une politique de sécurité (`Content-Security-Policy`, `connect-src 'none'`) qui interdit au navigateur toute connexion sortante et tout chargement de ressource venant d'un autre site ;
- **aucun traceur** : pas de cookie, pas de mesure d'audience, pas de publicité, pas de service tiers. La police Source Sans 3 est hébergée dans `docs/polices/` (licence SIL Open Font License, `docs/polices/OFL.txt`) ;
- **stockage local** : les réponses sont gardées dans le `localStorage` de l'appareil pour reprendre plus tard, et seulement une fois le questionnaire commencé. « Recommencer » efface les réponses ; « Effacer mes données de cet appareil » (accueil et page Méthode) efface tout, réglages compris ;
- **hébergement** : GitHub Pages reçoit, comme tout hébergeur, l'adresse IP des visiteurs, mais jamais leurs réponses.

## Licence

- **Code** (application, scripts, tests) : licence MIT, voir [`LICENSE`](LICENSE).
- **Données et textes** (`donnees/`, CSV, synthèse) : [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) d'Etalab, voir [`LICENCE-DONNEES.md`](LICENCE-DONNEES.md). Les extraits de programmes cités restent la propriété de leurs auteurs.
- **Police** Source Sans 3 (`docs/polices/`) : SIL Open Font License 1.1, voir [`docs/polices/OFL.txt`](docs/polices/OFL.txt).

---

Imaginé à Nantes par DrixLab - Développé par Claude dans les nuages
