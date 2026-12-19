# Mettre à jour les données d'« A voté »

Toutes les données de l'application sont dans ce dossier. L'application lit un fichier généré, `docs/data.js` : après chaque modification, il faut le régénérer.

```
donnees/
├── questions.json          thèmes et questions
├── candidats/<id>.json     un fichier par candidat : identité, résumé, positions
├── journal.md              historique des mises à jour
└── LISEZMOI.md             ce guide
```

## Procédure

1. Modifier les fichiers JSON (voir les cas ci-dessous).
2. Régénérer et vérifier :
   ```bash
   node scripts/construire.js
   node tests/donnees.test.js
   ```
   Le script refuse les données incohérentes et indique le fichier et la position en cause : question inconnue, valeur hors échelle, statut invalide, source manquante…
3. Ajouter une ligne dans `journal.md` : date, ce qui a changé, pourquoi.
4. Committer ensemble les JSON modifiés et `docs/data.js`.

## Format d'une position

Dans `candidats/<id>.json`, chaque position est rangée sous l'identifiant de la question :

```json
"loyers": {
  "valeur": 2,
  "statut": "sourcee",
  "source": "https://exemple.fr/programme/logement",
  "note": "Encadrement et gel des loyers pendant cinq ans.",
  "date": "2027-01-15"
}
```

| Champ | Obligatoire | Contenu |
|---|---|---|
| `valeur` | oui | `-2` = proposition « a » de la question, `-1` plutôt a, `0` entre les deux, `1` plutôt b, `2` = proposition « b » |
| `statut` | oui | `sourcee` : trouvée dans le programme, sur le site ou dans une déclaration du candidat. `deduite` : tirée de la ligne du parti, de votes ou d'un programme antérieur, faute de source récente |
| `source` | pour `sourcee`, sauf si `note` | lien vers la page qui justifie la position, de préférence le site de campagne |
| `note` | conseillé | la mesure en une phrase, telle que le candidat la formule |
| `date` | non | date de la déclaration ou du relevé (AAAA-MM-JJ) |

Une question absente des positions d'un candidat signifie « position inconnue » : elle compte pour 50 % dans le score (ni accord ni désaccord), et la couverture du candidat baisse d'autant.

Pour relire la formulation exacte des propositions a et b d'une question, voir `questions.json`.

## Cas courants

**Un candidat publie une mesure ou change d'avis.** Modifier `valeur`, passer `statut` à `sourcee`, renseigner `source`, `note` et `date`, puis mettre à jour `miseAJour` en tête du fichier du candidat, et son `resume` si besoin.

**Une position déduite est confirmée ou contredite par le programme.** Même chose : une source récente remplace toujours une déduction.

**Nouveau candidat.** Copier un fichier existant sous `candidats/<id>.json` : l'id contient seulement des minuscules, sans accent, et doit correspondre au nom du fichier. Remplir `nom`, `parti`, `site` (en https ; à omettre si aucun site n'existe), `resume`, `miseAJour` et les positions connues. Penser aussi à `candidats_presidentielle_2027.csv` à la racine du projet.

**Retrait d'un candidat.** Supprimer son fichier (l'historique Git le conserve) et le noter dans le journal.

**Nouvelle question.** Ajouter un objet dans `questions.json`, à la place voulue dans la liste, l'ordre étant celui du questionnaire :

```json
{ "id": "exemple", "theme": "vie", "titre": "Titre court et neutre",
  "aide": "Contexte factuel facultatif.",
  "a": "Première proposition, avec sa justification.",
  "b": "Proposition opposée, écrite de la même façon." }
```

Règles de rédaction, vérifiées en partie par les tests :
- les deux propositions sont symétriques, de longueur comparable, et chacune donne sa raison ;
- aucun nom de candidat ou de parti, aucun slogan ni nom de mesure emblématique d'un camp ;
- le titre décrit le sujet, pas une position ;
- l'aide, si elle existe, est purement factuelle.

**Carte politique.** Si la question oppose clairement plus d'État à plus de marché, ajouter `"axe": "eco"` ; si elle oppose ouverture et libertés à ordre, frontières et traditions, ajouter `"axe": "soc"`. Le champ `"sens"` vaut `1` si la proposition b est du côté « plus de marché » (axe eco) ou conservateur (axe soc), `-1` dans le cas inverse. Une question qui ne se range pas clairement sur un axe (Europe, défense, énergie, institutions…) n'a ni `axe` ni `sens`. Signaler tout ajout dans le journal : il déplace les candidats sur la carte.

Ensuite, renseigner la position des candidats sur cette question : sans cela, elle compte pour 50 % chez tout le monde et n'apporte rien au classement.

**Nouveau thème.** L'ajouter dans `themes` de `questions.json`, avec au moins une question.

**Supprimer ou renommer une question.** Retirer aussi la clé correspondante dans chaque fichier candidat, sinon le script le signalera. Les réponses déjà enregistrées par les visiteurs sur une question supprimée sont ignorées sans erreur.

**Modifier le contexte d'une question.** Dans `questions.json`, `contexte` décrit la situation actuelle en quelques phrases factuelles et datées ; `arguments.a` et `arguments.b` résument, en une phrase de longueur comparable, ce qu'avancent les défenseurs de la proposition a et de la proposition b. Rester descriptif, attribuer les arguments à leurs défenseurs (« ses partisans avancent… ») et ne jamais conclure.

**Candidat retiré de la liste de référence.** Déplacer son fichier dans `donnees/archives/` (il n'est plus lu par l'application) et le noter dans le journal.
