# Synthèse des thèmes de campagne — présidentielle 2027

Recherche arrêtée le **1er janvier 2027**. Premier tour prévu le 11 avril 2027, second tour le 25 avril. Liste officielle des candidats publiée par le Conseil constitutionnel après la clôture des parrainages (12 mars 2027).

## Méthode et limites

Il y a eu deux passes de recherche.

### Première passe : recherche web

Les positions ont d'abord été rassemblées par recherche web, faute d'accès direct aux sites. Les sources étaient :
- des extraits des sites de campagne et des partis ;
- la presse nationale (LCP, Public Sénat, franceinfo, Ouest-France, CNEWS…) ;
- des comparateurs de programmes (votons-2027.fr, France-Vote, MonVote2027, Repère 2027, Concorde 2027…).

En cas de désaccord entre sources, la plus proche du candidat ou la plus récente a été préférée.

### Seconde passe : lecture des sites de campagne (version 3)

Les sites de campagne ont ensuite été lus directement : 18 sites, environ 700 pages de programme, de mesures, de questions-réponses et de discours. Cette lecture a permis :
- d'ajouter 18 questions ;
- de rattacher la plupart des nouvelles positions à la page qui les justifie.

Les sources de chaque position sont dans `donnees/candidats/<id>.json` (champs `source` et `note`). L'application les affiche dans le détail des résultats.

Certains sites n'ont pas pu être lus :
- `marinetondelier.fr` était inaccessible ;
- `delphinebatho.fr` a refusé l'accès automatisé ;
- `les-patriotes.fr`, le site de Francis Lalanne et `lafrancehumaniste.fr` (programme détaillé de Dominique de Villepin) n'étaient pas autorisés dans l'environnement de recherche.

Les positions de ces candidats restent celles de la première passe.

### Troisième passe : sites ajoutés à l'environnement et mesures relayées (12 décembre 2026)

Les sites manquants ont été ajoutés à l'environnement de recherche, puis lus quand c'était possible :
- `les-patriotes.fr` (charte et projet de Florian Philippot) et `dieudolalanne2027.com` (programme de Francis Lalanne) ont été lus directement ;
- `lafrancehumaniste.fr` refuse toujours l'accès automatisé (refus du site lui-même) ;
- `marinetondelier.fr` reste refusé par le proxy de l'environnement, bien qu'il figure dans la liste des sites autorisés.

Pour les programmes inaccessibles ou publiés en PDF, les mesures ont été relevées via le comparateur votons-2027.fr. Celui-ci cite pour chaque mesure la source officielle (page du parti, programme ou tract). C'est cette source officielle qui est indiquée dans les données ; la note de la position précise « texte relevé via votons-2027.fr ». Ce comparateur n'a servi qu'à retrouver le texte des mesures, jamais pour attribuer une position sans texte du candidat.

Règles suivies :
- une position déjà sourcée n'a pas été modifiée ;
- une mesure tirée d'un programme antérieur (européennes 2024 pour Reconquête, présidentielle 2022 pour le PCF et le Parti animaliste) reste marquée **déduite**, avec désormais la source précise ;
- les sources secondaires de type ElyséeScope, dont les fiches semblent générées automatiquement, n'ont pas été utilisées.

Résultat : 449 positions sourcées sur 790, contre 285 sur 712 auparavant. Principaux apports :

| Candidat | Positions (sourcées) avant | Après |
|---|---|---|
| Florian Philippot | 14 (3) | 31 (28) |
| Marine Tondelier | 46 (9) | 46 (29) |
| Dominique de Villepin | 14 (13) | 23 (22) |
| Nicolas Dupont-Aignan | 36 (15) | 40 (31) |
| Raphaël Glucksmann | 40 (11) | 43 (25) |
| Marine Le Pen | 47 (16) | 47 (26) |
| Xavier Bertrand | 25 (10) | 30 (19) |
| Anasse Kazib | 27 (7) | 29 (18) |
| Nathalie Arthaud | 30 (4) | 32 (14) |
| Selma Labib | 26 (6) | 27 (13) |
| Francis Lalanne | 6 (3) | 12 (10) |
| Delphine Batho | 11 (6) | 12 (8) |

Quatre candidatures annoncées ont été ajoutées (voir plus bas) : Juan Branco, Antoine Mikolajczak, Mira Markovic et Teddy Riner.

### Quatrième passe : vérification de la liste des candidats (12 décembre 2026)

- **Ajoutés.** Trois candidatures déclarées manquaient :
  - Olivier Becht, déclaré le 24 septembre 2026 ([Ouest-France](https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-olivier-becht-ancien-ministre-du-commerce-exterieur-est-candidat-a-lelection-21252890-b800-11f1-b8f7-5b3ca074ea4b)) ;
  - Gilles Platret, déclaré le 8 octobre 2026 ([France 3](https://france3-regions.franceinfo.fr/bourgogne-franche-comte/saone-et-loire/chalon-sur-saone/gilles-platret-le-maire-de-chalon-sur-saone-se-declare-candidat-a-l-election-presidentielle-je-m-engage-resolument-vers-2027-3430416.html)) ;
  - Emmanuel Dubuisson, déclaré le 18 juin 2026, avec un site et un projet publiés.

  La passe précédente avait lu à tort Platret et Becht comme indécis : LCP les range bien parmi les candidatures déclarées.
- **Sites de campagne.**
  - Les 20 sites accessibles répondent.
  - marinetondelier.fr redirige désormais vers pourlecologie.fr.
  - glucks2027.fr ne répond pas à notre outil.
  - delphinebatho.fr refuse les accès automatisés.
  - votons-2027.fr ne relaie aucune nouvelle mesure depuis la troisième passe.

Ne sont pas ajoutés, faute de déclaration confirmée ou de programme :
- Jean Lassalle, dont la candidature dépend d'une collecte de fonds (100 000 euros visés en juillet 2026) ;
- Bernard Cazeneuve, qui a dit sa « volonté » d'être candidat sans l'officialiser et n'apparaît pas dans la liste de LCP ;
- les autres candidatures peu documentées listées par LCP (Clara Egger, Augustin Billetdoux, Joël Chevé, Christian Collovati, Sylvain Durif, Jean-François Legendre, Benoît Mathieu, Manolo Mlekuz, Erwan Rohou).

À surveiller :
- **Marine Tondelier.** Les adhérents des Écologistes ont approuvé à 67 % l'accord de coalition avec La France insoumise ; elle a retiré sa candidature le 13 décembre 2026 et soutient Jean-Luc Mélenchon ([Ouest-France](https://ouest-france.fr/elections/presidentielle/direct-presidentielle-2027-les-ecologistes-approuvent-a-67-l-accord-de-coalition-avec-lfi-marine-tondelier-retire-sa-candidature-77d13b28-c0b5-4904-8eae-f12ad2e07d25), [francemag](https://www.francemag.fr/article/4418/presidentielle-2027-marine-tondelier-se-retire-les-ecologistes-votent-a-67-pour-soutenir-jean-luc-melenchon)). Elle n'est plus dans l'outil.
- **François Ruffin.** Il a retiré sa candidature le 21 novembre 2026, sans soutenir d'autre candidat ([LCP](https://lcp.fr/actualites/francois-ruffin-se-retire-de-la-presidentielle-2027-sans-soutenir-aucun-des-candidats-de), [Ouest-France](https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-francois-ruffin-retire-sa-candidature-2e91a6fc-e5cd-11f1-bd4e-6f30b8f49e21)). Il est retiré de l'application depuis le 12 décembre 2026.

### Cinquième passe : liste Hémicycle, sites des partis et contexte des questions (13 décembre 2026)

- **Liste des candidats alignée sur [Hémicycle](https://hemicycle-france.fr/presidentielle-2027/candidats-declares)**, qui recense 36 candidatures déclarées au 30 novembre 2026 à partir de LCP, franceinfo et Public Sénat. L'outil compte désormais **36 candidats** : les 36 déclarés d'Hémicycle, moins Karim Bouamrane (voir ci-dessous), plus Marine Tondelier, dont la candidature dépend du vote des adhérents des Écologistes (10-13 décembre).
  - Ajoutés : Jean Lassalle, Clara Egger, Manolo Mlekuz, Jean-François Legendre, Sylvain Durif, Benoît Mathieu, Augustin Billetdoux, Joël Chevé, Christian Collovati, Erwan Rohou. Hormis Egger (RIC), aucun n'a publié de programme consultable : aucune position n'est renseignée et ils apparaissent comme insuffisamment documentés.
  - Karim Bouamrane, encore compté par Hémicycle, a retiré sa candidature le 3 décembre 2026 au profit de Raphaël Glucksmann ([LCP](https://lcp.fr/actualites/presidentielle-2027-karim-bouamrane-le-maire-ps-de-saint-ouen-retire-sa-candidature-et)) : il n'est pas dans l'outil.
  - Retirés de l'outil : Gilles Platret, classé « candidature pressentie » par Hémicycle, et Emmanuel Dubuisson, absent de son recensement. Leurs fiches sont conservées dans `donnees/archives/`.
  - Non ajoutés car seulement pressentis : François Hollande, Bernard Cazeneuve, Bruno Le Maire, Élisabeth Borne, Thierry Breton, Matthieu Pigasse.
- **Programmes cités par Hémicycle.** Les fiches « positions du programme » d'Hémicycle citent mot pour mot les programmes 2027 de Mélenchon, Tondelier, Philippe, Attal, Retailleau et Villepin, avec le lien vers le document d'origine. 84 positions ont été ajoutées, confirmées ou précisées à partir de ces citations ; la source indiquée est le programme, la note précise « citation relevée via hemicycle-france.fr ». Exemples : retraite par capitalisation pour Philippe (plutôt b → b), suppression de l'encadrement des loyers pour Retailleau, OTAN (pilier européen, pas de sortie) pour Villepin.
- **Sites des partis lus** (21 sites, environ 900 000 mots) : ruches.org, parti-equinoxe.fr, parti-animaliste.fr, debout-la-france.fr, pourlecologie.fr, rassemblementnational.fr, pcf.fr… Principaux apports :
  - Juan Branco : les 18 mesures relayées par votons-2027.fr sont toutes confirmées sur ruches.org/le-projet, et 9 positions sont ajoutées (Parcoursup, ZFE, Ukraine, médecins, constituante…).
  - Antoine Mikolajczak : 10 positions tirées du contre-budget 2027 d'Équinoxe (ISF rétabli, héritages, EPR2, AME…).
  - Mira Markovic : 7 positions tirées du programme du Parti animaliste (RIC, vote blanc, pesticides, éolien…).
  - Nicolas Dupont-Aignan : 16 mesures confirmées sur debout-la-france.fr, 3 ajoutées.
- **Correction des sources de Nathalie Arthaud.** votons-2027.fr attribuait dix mesures au dépliant de campagne de novembre 2026. À la lecture du dépliant, seule l'opposition au réarmement y figure ; l'expropriation des capitalistes est sur nathalie-arthaud.info. Les huit autres (régularisation, cannabis, fin de vie, fiscalité…) sont des citations réelles mais sans source primaire 2027 retrouvée : elles passent en « déduites ».
- **Toujours inaccessibles** : la page « projet 2027 » des Écologistes (vérification anti-robot, non contournée), le programme de Place publique (chargé en JavaScript), delphinebatho.fr et generationecologie.fr (refus du site), becht2027.fr (indisponible).
- **Contexte des questions.** Chaque question a désormais un texte « Comprendre le sujet » : la situation actuelle (loi en vigueur, chiffres publics arrondis, réformes récentes) et, pour chaque proposition, l'argument principal de ses défenseurs, en une phrase de longueur comparable. Ces textes sont dans `donnees/questions.json` (champs `contexte` et `arguments`).

### Onzième passe : mise à jour hebdomadaire (1er janvier 2027)

- **Calendrier** : le scrutin est avancé aux 11 et 25 avril 2027 (annonce de la présidence du 23 décembre, relevée par [Hémicycle](https://hemicycle-france.fr/presidentielle-2027/)).
- **Liste des candidats** : 38 (+3), comme les candidatures déclarées recensées par [Hémicycle](https://hemicycle-france.fr/presidentielle-2027/candidats-declares). Gilles Platret ([BFMTV](https://www.bfmtv.com/politique/elections/presidentielle/presidentielle-2027-le-maire-divers-droite-de-chalon-sur-saone-gilles-platret-annonce-sa-candidature_AN-202610090630.html)) revient avec ses trois positions ; Philippe Petit ([RCI](https://rci.fm/node/5426649)) et Serge Tinland, cité par le seul recensement d'Hémicycle, n'ont pas de programme trouvé. Amine Kessaci soutient Raphaël Glucksmann (22 décembre).
- **Dominique de Villepin** : les pages thématiques du programme sont désormais lisibles. Dix positions ajoutées : [écologie et énergie](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-ecologie.html) (phytosanitaires divisés par deux, prix agricoles tenant compte des coûts, électricité proche du coût de production français, carburants encadrés entre 1,75 et 2,50 €), [numérique](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-numerique.html), [éducation](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-education.html), [sécurité](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-securite.html), et [questions fréquentes](https://lafrancehumaniste.fr/questions-frequentes.html) (fiscalité du capital alignée sur celle du travail, déserts médicaux). La [page immigration](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-immigration.html) ne fixe pas de réduction explicite : la position « plutôt b », relevée en décembre, reste à vérifier.
- **Marine Le Pen** : sa [réforme des retraites](https://marinelepen.com/actualites/marine-le-pen-presente-sa-reforme-pour-reparer-le-systeme-de-retraites) prévoit un pilier de capitalisation obligatoire (« plutôt b » → « b ») et l'abrogation de la réforme actuelle au 1er janvier 2028.
- **Xavier Bertrand** : il prépare sur les retraites [« une autre voie que le report de l'âge de départ ou la capitalisation »](https://www.nousfrance.fr/2026/12/xavier-bertrand-les-jeux-ne-sont-pas-faits-le-figaro/) (30 décembre) : capitalisation « plutôt b » → « plutôt a », âge de départ « plutôt a » → position médiane. Sa déclaration officielle est toujours attendue.
- **David Lisnard** : [fin de l'automaticité du droit du sol](https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-sur-l-immigration/) et [privatisation de France 2](https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-privatiser-les-services-publics/) sourcées.
- **Sources précisées** : [Éric Zemmour](https://www.ericzemmour.fr/priorites) (immigration, régularisations, dépense publique, impôt sur la fortune) et [Anasse Kazib](https://anasse2027.fr/programme) (SMIC, retraite à 60 ans).
- **Questions et thèmes** : inchangés (54 questions, 11 thèmes).
- **Inaccessibles** : melenchon2027.fr (vérification anti-robot, non contournée), delphinebatho.fr (erreur 429), franceinfo.fr (refusé par le réseau de l'environnement).
- Bilan : 830 positions dont 578 sourcées (contre 816 et 561).

### Dixième passe : mise à jour hebdomadaire (25 décembre 2026)

- **Liste des candidats** : inchangée (35), identique aux candidatures déclarées recensées par [Hémicycle](https://hemicycle-france.fr/presidentielle-2027/). Soutiens : Bernard Cazeneuve pour Raphaël Glucksmann (18 décembre), L'Après pour Jean-Luc Mélenchon (17 décembre). Hémicycle signale que les dates du scrutin (18 avril et 2 mai 2027) pourraient être avancées d'une semaine.
- **Sites** : revue des pages publiées ou modifiées depuis le 18 décembre sur 32 sites (et non 37 comme indiqué d'abord), dont 24 avec des dates exploitables. Peu de mesures nouvelles pendant la trêve des fêtes : la plupart des publications sont des comptes rendus de déplacements et des entretiens.
- **Gabriel Attal** : le [plan Messmer II](https://attalpresident.fr/actualites/electrifier-la-france-plan-messmer-gabriel-attal) (23 décembre) ajoute aux 14 EPR2 l'accélération de « l'hydraulique, le solaire, l'éolien » : position sur l'éolien et le solaire désormais sourcée. Son [projet retraites](https://attalpresident.fr/actualites/retraites-gabriel-attal-systeme-libre-simple-universel) (24 décembre) confirme la suppression de l'âge légal et le pilier de capitalisation.
- **David Lisnard** : pages « questions » de Nouvelle Énergie, avec citations datées : [non-remplacement des départs de fonctionnaires](https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/) (400 000 à 450 000 agents de moins) et [suspension des CEE sur les carburants](https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-faire-baisser-le-prix-du-carburant/).
- **Questions et thèmes** : inchangés (54 questions, 11 thèmes).
- **Inaccessibles** : delphinebatho.fr et poligraph.fr (erreur 429, non contournée), franceinfo.fr (refusé par le réseau de l'environnement).
- Bilan : 816 positions dont 561 sourcées (contre 815 et 558).

### Neuvième passe : mise à jour hebdomadaire (18 décembre 2026)

- **Liste des candidats** : inchangée (35). Aucune déclaration ni aucun retrait daté du 17 ou du 18 décembre n'a été trouvé ; les recensements de presse divergent toujours (de 37 à 41 « déclarés ») parce qu'ils ne retiennent pas les mêmes candidatures mineures.
- **Jean-Luc Mélenchon** : [accord de coalition LFI–Écologistes](https://melenchon2027.fr/programme/les-accords-de-coalition/) publié sur le site de campagne. Positions sourcées : 100 % renouvelables en 2060 (éolien, solaire, énergies marines), Europe (révision des traités, plus de pouvoirs au Parlement européen, fin de l'unanimité fiscale, budget européen à 2 % du PIB, mais dérogations temporaires aux règles européennes : position médiane), Ukraine (soutien financier et livraisons d'armes maintenus tant que dure la guerre, avec recherche d'un cessez-le-feu : plutôt b).
- **David Lisnard** : le [programme de Nouvelle Énergie](https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/) fait de « l'âge légal de 65 ans » un « impératif national urgent » : âge de départ passé de « plutôt a » à « a ».
- **Antoine Mikolajczak** : [réforme des retraites d'Équinoxe](https://parti-equinoxe.fr/reforme-retraites/) publiée le 17 décembre (comptes notionnels en répartition dès 2029, âge minimum de 63 ans, âge de référence de 64 ans porté à 65 puis 66 ans, fonds de réserve capitalisé collectif) : deux positions ajoutées (âge de départ, financement des retraites).
- **Sources précisées** (valeurs inchangées sauf mention) : Fabien Roussel ([SMIC à 2 200 €](https://www.fabienroussel2027.fr/pages/7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois), [retraite à 60 ans](https://www.fabienroussel2027.fr/pages/6PvrviL8flP14wf1fPJglI/retraite-a-60-ans), [20 EPR2 et 12 petits réacteurs](https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050)) ; Gabriel Attal ([100 000 postes en moins](https://attalpresident.fr/programme/mesures/cent-mille-postes-en-moins), [aucune hausse d'impôts](https://attalpresident.fr/programme/mesures/aucune-hausse-impots), [immigration à points](https://attalpresident.fr/programme/mesures/immigration-systeme-a-points), [soutien à l'Ukraine](https://attalpresident.fr/actualites/gabriel-attal-se-rend-en-ukraine), [journée référendaire annuelle](https://attalpresident.fr/programme/mesures/journee-referendaire-annuelle) : référendum d'initiative citoyenne passé de « a » à « plutôt a », la journée étant préparée avec les citoyens mais sans déclenchement par pétition).
- **Questions et thèmes** : inchangés (54 questions, 11 thèmes).
- Bilan : 815 positions dont 558 sourcées (contre 813 et 554).

### Huitième passe : tour complet des sites de campagne (17 décembre 2026)

- **Nouveau crawl** de 37 sites (25 sites de campagne et 12 sites de partis), jusqu'à 150 pages par site : environ 1 300 pages nouvelles ou modifiées depuis la passe précédente, relues en priorité.
- **Gabriel Attal** a mis en ligne un [programme détaillé](https://attalpresident.fr/programme) (mise à jour du 12 décembre 2026, 23 thématiques). Positions précisées : groupes de niveau au collège, âge légal remplacé par la durée de cotisation, pilier de capitalisation dès la naissance, aucune hausse d'impôt sur l'héritage, suppression des remises de peine pour les multirécidivistes, plafond d'heures supplémentaires supprimé, zéro déficit en 2037, défense à 3,5 % du PIB en 2035.
- **Natacha Polony** a publié [« 15 mesures pour changer la France »](https://www.npolony.fr/projet/mesures/programme-mesures.pdf) et tenu son premier meeting le 12 décembre : relance du nucléaire, fiscalité des très hauts patrimoines et des gros héritages, déficit sous 3 % en 2032.
- **Autres précisions sourcées** : Édouard Philippe (SMIC, non-remplacement d'un tiers des départs à la retraite de fonctionnaires, « collège commun » sans groupes de niveau), Éric Zemmour (page « Priorités » : fin des droits de succession, baisse des taxes sur les carburants, suppression de l'AME), Fabien Roussel (recrutements publics, gel des budgets militaires, sortie de l'OTAN, prix planchers agricoles), Olivier Becht, David Lisnard, Jean-Luc Mélenchon, Nicolas Dupont-Aignan.
- **Deux questions ajoutées**, sur des sujets traités par de nombreux programmes avec des réponses opposées :
  - **Logements sociaux (loi SRU)** : suppression ou fin des quotas (Le Pen, Retailleau, Lisnard), assouplissement (Dupont-Aignan, Becht), maintien ou relèvement à 30 % (Mélenchon, Roussel).
  - **Service national** : service obligatoire (Philippe, Mélenchon avec une « conscription citoyenne » de neuf mois, Dupont-Aignan, Becht, un mois de service civique pour Attal), contre (Kazib : « Non au SNU »).
- Sujets examinés mais non retenus : interdiction des réseaux sociaux avant 15 ans (aucun candidat documenté n'y est opposé), port du voile (trop peu de positions explicites et sourcées).
- **Teddy Riner** : son site reste un site sportif, sans programme ; aucune position renseignée.
- Bilan : 54 questions, 813 positions dont 554 sourcées (contre 510).

### Septième passe : mise à jour du 17 décembre 2026

- **Liste des candidats inchangée** : le [recensement d'Hémicycle](https://hemicycle-france.fr/presidentielle-2027/candidats-declares) mis à jour le 14 décembre compte les mêmes 35 candidatures déclarées que l'outil. Xavier Bertrand doit encore préciser ses intentions d'ici la fin de l'année ; François Hollande a repoussé sa décision à janvier 2027.
- **Marine Le Pen** : la Cour de cassation a rejeté ses questions prioritaires de constitutionnalité le 16 décembre 2026 ; son pourvoi contre sa condamnation en appel sera examiné le 4 mars 2027, avec une décision attendue avant le premier tour ([CNews](https://www.cnews.fr/france/2026-12-16/proces-du-rn-la-cour-de-cassation-rejette-les-qpc-de-marine-le-pen-1973670)).
- **David Lisnard** : sans programme officiel, il a rappelé ses principales mesures à son premier grand meeting, à Lyon le 13 décembre ([LCP](https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793)). 8 positions ajoutées ou précisées : allocation sociale unique plafonnée, liberté d'installation des médecins, majorité pénale à 16 ans, prestations non contributives après dix ans de résidence, analyse vidéo par l'IA, référendum élargi (article 11, seuil du RIP abaissé), âge de départ « choisi librement » (en plus de l'âge légal de 65 ans de son programme).
- **Programmes cités par Hémicycle** : aucune modification depuis le 13 décembre.

### Sixième passe : revue complète des candidats et des questions (13 décembre 2026)

- **Statut des candidatures revérifié** (presse et Hémicycle) :
  - Marine Tondelier a retiré sa candidature le 13 décembre 2026, après l'approbation à 67 % par les adhérents des Écologistes de l'accord de coalition avec LFI ([Ouest-France](https://ouest-france.fr/elections/presidentielle/direct-presidentielle-2027-les-ecologistes-approuvent-a-67-l-accord-de-coalition-avec-lfi-marine-tondelier-retire-sa-candidature-77d13b28-c0b5-4904-8eae-f12ad2e07d25), [francemag](https://www.francemag.fr/article/4418/presidentielle-2027-marine-tondelier-se-retire-les-ecologistes-votent-a-67-pour-soutenir-jean-luc-melenchon)). Sa fiche est archivée ; celle de Jean-Luc Mélenchon mentionne désormais le soutien des Écologistes.
  - Aucune autre déclaration ni aucun autre retrait trouvé depuis le 6 décembre. Xavier Bertrand reste dans l'outil (candidature annoncée en août) ; François Hollande, Bernard Cazeneuve et les autres personnalités pressenties n'ont pas officialisé de candidature. Aucun accord n'est conclu sur une primaire de la droite et du centre.
  - L'outil compte **35 candidats**.
- **Questions retirées** : « vote blanc » et « nombre de parlementaires ». Tous les candidats dont la position est connue (10 et 6) sont du même côté : ces questions ne départagent personne et avantagent mécaniquement les petits candidats qui en parlent.
- **Questions ajoutées** (52 au total), sur des sujets où les programmes s'opposent nettement et que les comparateurs de programmes (Hémicycle notamment) retiennent :
  - **Imposition des revenus du capital** (flat tax ou barème progressif), thème Finances publiques et impôts : 10 positions ;
  - **Organisation du collège** (collège unique ou groupes de niveau), thème Santé et éducation : 10 positions ;
  - **Peines minimales** (peines planchers), thème Sécurité et justice, qui ne comptait que deux questions : 15 positions ;
  - **Droit national et droit européen** (primauté de la loi française sur le droit de l'UE et la CEDH), thème Démocratie et institutions : 12 positions.
  
  Chacune a un contexte factuel et les arguments des deux camps. Les positions viennent des programmes (citations relevées sur les sites ou via Hémicycle) ; quand seule la ligne du parti est connue, la position est marquée « déduite ».
- **Programmes cités par Hémicycle, suite** : projet du PS pour Raphaël Glucksmann (SMIC à 1 690 € net, retour à 62 ans, AME, régulation de l'installation des médecins, aide à mourir…), programme de Nouvelle Énergie pour David Lisnard, brochure de l'été 2026 de Lutte ouvrière (régularisation de tous les sans-papiers, liberté de circulation : ces positions de Nathalie Arthaud redeviennent sourcées) et projet des Patriotes pour Florian Philippot. 72 positions ajoutées ou précisées au total.

### Statut des positions

- **Positions sourcées ou déduites.** Chaque position est soit **sourcée**, c'est-à-dire trouvée dans une source 2027, soit **déduite** de la ligne du parti, de votes ou d'un programme antérieur. L'application l'indique et permet d'exclure les positions déduites du calcul.
- **Positions inconnues.** Si rien de fiable n'a été trouvé, la position reste vide. Dans le score, elle compte pour 50 %, ce qui est neutre, et la couverture du candidat baisse d'autant.
- **Programmes en cours.** Plusieurs candidats (Le Pen, Zemmour, Bertrand, Roussel, Batho, Lalanne, Polony) n'avaient pas publié de programme complet à cette date. Polony annonce son programme chiffré pour janvier 2027.

### Apports de la seconde passe, par candidat

- **Édouard Philippe**
  - Immigration légale divisée par deux, moratoire sur le regroupement familial.
  - Rétablissement des peines planchers, 30 000 places de prison.
  - Service national obligatoire.
  - Une semaine par an de consultations obligatoires dans les déserts médicaux.
  - Indemnisation chômage limitée à 12 mois avant 50 ans.
  - Reconnaissance faciale ciblée.
  - Encadrement des loyers laissé aux maires.
- **Gabriel Attal**
  - Refus du traité Mercosur, prix planchers agricoles.
  - Uniforme au collège et au lycée.
  - Réseaux sociaux interdits aux moins de 15 ans par référendum.
  - Fin de l'excuse de minorité automatique.
  - Réduction du nombre de parlementaires.
  - Regroupement familial durci.
  - Réforme de l'assurance chômage.
- **Bruno Retailleau**
  - Suppression de l'encadrement des loyers.
  - Aides sociales plafonnées à 70 % du SMIC, allocations chômage plafonnées.
  - Uniforme au collège.
  - Régulation de l'installation des médecins.
  - Data centers souverains.
- **Jean-Luc Mélenchon**
  - Gel puis encadrement des loyers partout, échelle mobile des salaires.
  - Régulation de l'installation des médecins.
  - Moratoire sur les zones à faibles émissions.
  - Fin des expérimentations de reconnaissance faciale.
  - Abrogation de Parcoursup.
  - Vote blanc reconnu et vote obligatoire.
  - Prix planchers agricoles.
- **Fabien Roussel**
  - Indexation des salaires et des pensions.
  - Carburant plafonné à 1,60 €, TVA à 5,5 % sur le gaz et l'électricité.
  - Sortie du marché européen de l'électricité.
  - Abrogation de Parcoursup.
- **Marine Le Pen**
  - Prix intérieur de l'électricité fixé par la France, TVA à 5,5 % sur l'énergie.
  - Priorité nationale dans la commande publique, rejet du Mercosur.
- **Natacha Polony** (15 premières mesures)
  - Référendum d'initiative citoyenne sur le modèle suisse.
  - Plan immigration inspiré du Danemark : regroupement familial après cinq ans et deux SMIC, délit de séjour irrégulier.
  - Peines de prison dès la première condamnation pour violence.
  - Service territorial obligatoire de trois ans pour les nouveaux médecins.
  - Encadrement et gel des loyers.
  - Taxe sur les gains de l'intelligence artificielle.
  - Pas de sortie de l'euro.
- **François Asselineau** (programme de l'UPR en ligne)
  - Retraite par répartition inscrite dans la Constitution.
  - Renationalisations.
  - Interdiction du glyphosate.
  - Peines planchers.
  - Référendum sur le regroupement familial et le droit du sol.
  - Vote blanc reconnu, réduction de 35 % du nombre de parlementaires.
- **David Lisnard**
  - Suppression des zones à faibles émissions et des régularisations après entrée clandestine.
  - Réforme de l'assurance chômage.
- **Extrême gauche (Kazib, Labib, Arthaud)**
  - Régularisation de tous les sans-papiers.
  - Gel des loyers, abrogation de Parcoursup.
  - Échelle mobile des salaires.

## Les grands clivages

| Thème | Lignes de partage |
|---|---|
| **Retraites** | Retour à 60–62 ans : gauche (LFI, PCF, Écologistes, extrême gauche) et RN. Report à 65 ans et/ou capitalisation : Philippe, Retailleau, Lisnard, Zemmour. Capitalisation obligatoire aussi pour Le Pen. Ni report ni capitalisation : Bertrand (autre voie annoncée, sans détail). Système à points sans âge légal : Villepin. |
| **Fiscalité** | ISF ou taxe Zucman : toute la gauche, Villepin (ISF oui, Zucman non). Rejet : Le Pen (impôt sur la fortune financière à la place), Attal, Retailleau, Lisnard, Zemmour, Bertrand, Philippe. |
| **Finances publiques** | Forte baisse de la dépense : Lisnard (sous 50 % du PIB), Retailleau (~200 Md€), Philippe (~150 Md€), Attal (déficit sous 3 %). |
| **Immigration** | Référendum et fin du droit du sol : Le Pen, Retailleau, Zemmour, Bertrand, Dupont-Aignan. Quotas ou système à points : Philippe, Attal. Réduction marquée des titres : Lisnard (÷8), Philippe (~200 000/an). |
| **Europe** | Sortie de l'UE : Asselineau, Philippot, Lalanne ; référendum : Dupont-Aignan. Europe fédérale ou plus intégrée : Glucksmann, Attal, Écologistes. |
| **OTAN / Ukraine** | Sortie du commandement intégré : LFI. Soutien militaire fort : Glucksmann, Philippe, Attal, Retailleau, Lisnard, Villepin. Aide réduite ou refusée : Le Pen (aide financière coupée), Dupont-Aignan, Asselineau. |
| **Nucléaire** | Relance : RN, PCF, Philippe, Attal, Retailleau, Villepin, Lisnard. Glucksmann : projet du PS jugé « plutôt pour » de nouveaux réacteurs par Hémicycle. Sortie : LFI, Écologistes, Batho. |
| **Institutions** | VIe République et RIC : LFI. RIC : large majorité des petits candidats, RN, Reconquête, Écologistes. Contre le RIC : Philippe, Glucksmann, Attal ; Retailleau préfère abaisser les seuils du référendum d'initiative partagée. |

## Candidat par candidat

### Marine Le Pen — Rassemblement national
- Retraite modulée entre 60 et 62 ans selon l'âge de début de carrière, 40 à 42 annuités ; pilier de capitalisation obligatoire ; abrogation de la réforme actuelle au 1er janvier 2028.
- Priorité nationale inscrite dans la Constitution, référendum sur l'immigration, quotas votés par le Parlement, fin du droit du sol.
- Contribution nette au budget de l'UE plafonnée à 5 Md€ ; maintien dans l'OTAN ; aide financière à l'Ukraine coupée, aide matérielle maintenue.
- Plus de nucléaire, moratoire sur les renouvelables, baisse de la TVA sur l'énergie.
- Rejet de la taxe Zucman, impôt sur la fortune financière à la place.
- Programme présidentiel complet non publié à cette date.

### Jean-Luc Mélenchon — La France insoumise
- « L'Avenir en commun » (1 069 mesures) : SMIC à 1 700 € net, retraite à 60 ans avec 40 annuités, pensions +10 %.
- ISF climatique, taxe Zucman de 2 % sur les centimillionnaires.
- Assemblée constituante (VIe République), proportionnelle intégrale, RIC.
- Planification écologique, sortie du nucléaire, abandon de Cigéo.
- Sortie du commandement intégré de l'OTAN ; soutien à l'Ukraine, y compris par des livraisons d'armes, tant que dure la guerre (accord de coalition).
- Accord de coalition avec Les Écologistes : 100 % renouvelables en 2060, révision des traités européens.
- Droit à mourir dans la dignité.

### Édouard Philippe — Horizons
- « Croire en nous » (tome 1) : retraite à 65 ans et 45 annuités.
- Environ 150 Md€ d'économies, règle d'or (déficit ramené à 2 %), 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides en moins.
- Quotas d'immigration de travail, titres de séjour ramenés à environ 200 000 par an.
- Europe « combative », marché unique achevé, maintien dans l'OTAN, soutien militaire à l'Ukraine, défense en forte hausse.
- Relance du nucléaire ; refus de la légalisation du cannabis ; contre le RIC et la proportionnelle intégrale.

### Gabriel Attal — Renaissance
- Priorités : école, travail et salaires, frontières, IA.
- Déficit sous 3 %, pas de hausse d'impôts pendant cinq ans, 100 000 postes publics en moins.
- « Constitution du travail », 13e mois pour les classes moyennes, réforme de l'assurance chômage.
- Enseignants +200 à 500 € par mois, moins de 20 élèves par classe en primaire, réseaux sociaux interdits avant 15 ans.
- Immigration de travail à points, quotas annuels, regroupement familial durci.
- Journée référendaire annuelle ; Europe plus intégrée ; relance du nucléaire ; ministère de l'Eau.

### Bruno Retailleau — Les Républicains
- Référendum sur l'immigration après révision constitutionnelle, fin du droit du sol, AME réformée, OQTF appliquées.
- Près de 200 Md€ d'économies en cinq ans, suppression des impôts de production, baisse des droits de succession, heures supplémentaires défiscalisées.
- Retraites : part de capitalisation ; l'âge visé diffère selon les sources (63, 64 ou 65 ans).
- Nucléaire prolongé jusqu'à 80 ans, fin des subventions aux renouvelables.
- Contre la taxe Zucman et la proportionnelle ; préfère abaisser les seuils du RIP plutôt qu'un RIC.

### Fabien Roussel — Parti communiste français
- SMIC à 2 200 € brut, salaires et retraites indexés sur l'inflation, retraite à 60 ans.
- ISF renforcé.
- Relance du nucléaire public (jusqu'à 20 EPR2 et 12 petits réacteurs d'ici 2050 selon une source).
- Programme 2027 pas encore arrêté.

### Nicolas Dupont-Aignan — Debout la France
- Carburant −20 %, gaz −50 %, fonds de relocalisation de 4 Md€ par an, SMIC à 1 600 € net par baisse des cotisations.
- RIC, moins de parlementaires, suppression des régions.
- 10 000 policiers et gendarmes, 40 000 places de prison.
- Contrôle aux frontières, fin du droit du sol par référendum, AME remplacée.
- Référendum sur l'appartenance à l'UE ; paix négociée en Ukraine, refus de la financer ; contre l'aide à mourir.

### Francis Lalanne (avec Dieudonné) — France Libre
- Souveraineté nationale, Frexit, sortie de l'OTAN, RIC, réforme de la justice.
- Peu de mesures chiffrées publiées.

### Raphaël Glucksmann — Place publique (investi par la primaire PS / PP / GRS du 11 octobre 2026)
- Taxe Zucman (condition de tout accord de gouvernement) et taxation du 1 % des plus gros héritages pour financer 15 Md€ de hausse des salaires nets.
- Abrogation de la réforme de 2023 et Haut Conseil des retraites piloté par les partenaires sociaux ; l'âge de départ visé varie selon les sources.
- Fonds européen de défense de 500 Md€ par emprunt commun, fin du droit de veto, dissuasion française étendue à l'UE, aide militaire à l'Ukraine renforcée.
- Parc nucléaire prolongé ; nouveaux EPR2 seulement après examen par la Cour des comptes.

### Marine Tondelier — Les Écologistes (candidature retirée le 13 décembre 2026)
- « Pour une prospérité écologique » : neutralité carbone en 2040, sortie progressive du nucléaire, renouvelables, rénovation thermique.
- ISF climatique, taxe Zucman, TVA verte, avion plus taxé au profit du train.
- Retour de la retraite à 62 ans ; « République écologique et citoyenne ».
- Dépénalisation de l'usage personnel des drogues avec vente réglementée, interdiction du tabac.
- Candidature retirée le 13 décembre 2026 après le vote des adhérents sur l'accord avec LFI ; fiche archivée, hors de l'outil.

### Delphine Batho — Génération écologie
- Décroissance : sortie des fossiles, consommation d'énergie divisée par deux, sortie du nucléaire civil vers 2040–2045.
- Réduction de la production des secteurs les plus polluants, réduction du temps de travail.
- Sortie des pesticides de synthèse, interdiction du glyphosate et des néonicotinoïdes.

### Éric Zemmour — Reconquête
- Deux millions d'immigrés en moins sur le quinquennat, référendum sur l'immigration, renvoi des délinquants étrangers.
- Retraite à 64 puis 65 ans avec capitalisation (chiffres incertains).
- Rejet de la taxe Zucman, baisse générale des impôts.
- Programme 2027 détaillé non publié ; plusieurs positions reprises de 2022.

### Nathalie Arthaud — Lutte ouvrière
- Hausse générale des salaires (minimum de 2 000 à 2 200 € net selon les sources), indexation sur les prix.
- Interdiction des licenciements, réquisition des entreprises qui passent outre, partage du travail sans perte de salaire.

### Anasse Kazib — Révolution permanente
- SMIC à 2 000 €, indexation des salaires, retraite à 60 ans.
- Interdiction des licenciements et suppressions d'emplois ; lutte contre l'impérialisme français.

### Selma Labib — NPA-Révolutionnaires
- +400 € net pour tous, aucun revenu sous 2 000 € net, échelle mobile des salaires.
- Interdiction des licenciements.

### Florian Philippot — Les Patriotes
- Frexit (fin de la contribution nette d'environ 15 Md€ par an).
- Droits de douane supplémentaires de 10 % visant notamment la Chine et le Mercosur.
- Retrait annoncé si Philippe de Villiers se présente.

### François Asselineau — Union populaire républicaine
- Sortie de l'UE (article 50), de l'euro et de l'OTAN, retour au franc.
- SMIC +24 % sur le quinquennat, police +20 %, défense à 3 % du PIB.
- Opposé à l'aide à l'Ukraine.

### Xavier Bertrand — Nous France
- Baisse des impôts de production financée par la baisse des dépenses, refus de l'ISF.
- Quotas d'immigration votés par le Parlement, référendum constitutionnel, fin du droit du sol, expulsion des étrangers condamnés.
- Retraite : ni report de l'âge de départ ni capitalisation, autre voie annoncée sans détail (30 décembre 2026).
- Contre la proportionnelle intégrale. Programme complet non publié.

### Dominique de Villepin — La France humaniste
- « Réussir à nouveau » (258 propositions en 25 chapitres).
- Retraite à points sans âge légal, trois étages dont une capitalisation publique, référendum en 2028.
- « Big bang » fiscal (neuf impôts), retour de l'ISF mais pas de taxe Zucman, successions en ligne directe exonérées jusqu'à 1 M€.
- Immigration : livre blanc, conférence de consentement d'un an et loi de programmation.
- Fiscalité du capital alignée sur celle du travail, phytosanitaires réduits de moitié d'ici 2030, carburants encadrés entre 1,75 et 2,50 € le litre.
- Pilier européen dans l'OTAN, défense à 3,5 % du PIB, « Buy European Act », soutien à l'Ukraine.
- EPR2 poursuivis ; autoroutes rendues à l'État ; référendums réguliers, vote à 16 ans, nouvelle élection si 50 % de votes blancs.

### David Lisnard — Nouvelle Énergie
- Dépense publique sous 50 % du PIB en dix ans (jusqu'à 200 Md€ d'économies par an).
- Étage de retraite par capitalisation obligatoire, âge légal à 65 ans, pensions élevées désindexées.
- Suppression des droits de succession entre parents et enfants, forte baisse des impôts sur le travail.
- Titres de séjour divisés par huit, suppression de l'AME, délit de séjour irrégulier, rétention jusqu'à 24 mois.
- Défense au-delà de 3 % du PIB, maintien dans l'OTAN, soutien à l'Ukraine.
- Légalisation encadrée du cannabis ; contre l'aide à mourir.

### Natacha Polony — Nous sommes la France
- Fonds souverain d'au moins 400 Md€ (épargne fléchée) pour un million d'emplois industriels.
- Salaires nets +250 € par mois, priorité aux producteurs français dans la commande publique, encadrement et gel des loyers, taxe sur les gains de l'IA et de la robotisation.
- Recréation des écoles normales, certifications nationales anonymes de la 6e à la terminale.
- Asile externalisé sur le modèle danois.

### Juan Branco — Les Ruches
- Sortie de l'UE, de l'euro et de l'OTAN ; nationalisation de la distribution d'électricité, de l'eau et d'un pôle public de l'armement.
- Rétablissement de l'ISF, droits de succession supprimés pour 90 % des foyers et très lourds au-delà de 40 M€, RSA sans condition dès 18 ans.
- Prix planchers agricoles, blocage des traités de libre-échange ; 14 EPR2.
- « Fin du modèle Badinter » (peines réellement exécutées) ; référendums et révocations à l'initiative des citoyens.

### Antoine Mikolajczak — Équinoxe
- Taxe carbone redistribuée à 80 % aux ménages.
- Proportionnelle avec ancrage territorial, vote blanc pris en compte, Sénat tiré au sort parmi les élus locaux.
- Prévention en santé, sécurité sociale de l'alimentation.
- Retraites (17 décembre 2026) : comptes notionnels en répartition, âge minimum de 63 ans, âge de référence suivant l'espérance de vie, fonds de réserve capitalisé collectif.

### Mira Markovic — Parti animaliste
- Condition animale : sortie de l'élevage intensif, ministère de la Protection animale.
- Programme 2027 non publié : positions déduites du programme 2022 (pesticides, RIC).

### Teddy Riner — La France qu'on veut
- Candidature annoncée le 9 novembre 2026 ; programme pas encore publié, aucune position renseignée.

### Olivier Becht — Le Projet France
- Député du Haut-Rhin, ancien ministre du Commerce extérieur, « à l'extrême centre ».
- Confédération européenne à 6–10 États, CDI universel remplaçant chômage et RSA, retraite à points, RIC et vote blanc reconnu, immigration choisie votée chaque année par le Parlement.
- 16 positions relevées dans son livre-programme via votons-2027.fr.

### Clara Egger — Solution démocratique
- Politiste, cofondatrice de Solution démocratique ; candidature centrée sur le référendum d'initiative citoyenne, y compris constituant.
- 1 position relevée (RIC).

### Autres candidatures déclarées sans programme publié
- Jean Lassalle (Résistons !), Manolo Mlekuz (Trajectoire), Jean-François Legendre (À nous maintenant), Sylvain Durif, Benoît Mathieu, Augustin Billetdoux, Joël Chevé (La France adulte), Christian Collovati, Erwan Rohou (Mouvement écologiste indépendant), Philippe Petit (UDEM, Martinique), Serge Tinland.
- Recensés par Hémicycle et LCP ; aucun programme consultable trouvé, aucune position renseignée. Les informations disponibles sur Manolo Mlekuz sont minces et contradictoires (un film sorti en décembre 2026 met en scène un jeune candidat du même nom) : sa présence suit le recensement d'Hémicycle.

### Retirés de l'outil le 13 décembre 2026
- Marine Tondelier (Les Écologistes) : candidature retirée le 13 décembre 2026, soutien à Jean-Luc Mélenchon.
- Karim Bouamrane (PS) : candidature retirée le 3 décembre 2026 au profit de Raphaël Glucksmann.
- Emmanuel Dubuisson (absent du recensement d'Hémicycle) : fiche conservée dans `donnees/archives/`. Gilles Platret, retiré le même jour, est revenu dans l'outil le 1er janvier 2027.

## Principales sources

- Sites de campagne : voir `candidats_presidentielle_2027.csv`.
- Presse : [LCP – programme Mélenchon](https://lcp.fr/actualites/presidentielle-2027-ce-qui-change-dans-le-nouveau-programme-de-jean-luc-melenchon-444841), [LCP – programme Villepin](https://www.lcp.fr/index%2Ephp/actualites/presidentielle-2027-que-retenir-des-258-propositions-du-programme-de-dominique-de), [Public Sénat – primaire de la gauche](https://www.publicsenat.fr/actualites/politique/primaire-de-la-gauche-raphael-glucksmann-plie-le-match-et-remporte-le-scrutin-des-le-premier-tour-avec-66), [CNEWS – programme Dupont-Aignan](https://www.cnews.fr/france/2026-11-12/presidentielle-2027-baisse-des-prix-de-lenergie-entreprises-patriotes-nicolas), [CNEWS – Tondelier et les drogues](https://www.cnews.fr/france/2026-11-13/presidentielle-2027-marine-tondelier-veut-interdire-le-tabac-mais-depenaliser-la), [Le JDD – programme Polony](https://www.lejdd.fr/politique/presidentielle-le-programme-de-natacha-polony-entre-gaullisme-et-social-democratie-danoise-191043), [The Local – programme Philippe](https://www.thelocal.fr/20261125/tax-cuts-for-new-parents-and-national-service-edouard-philippes-2027-manifesto), [The Local – fiscalité comparée](https://www.thelocal.fr/20261201/compared-the-french-presidential-candidates-key-policies-around-taxes), [Ouest-France – nucléaire](https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-nouveaux-reacteurs-sortie-quelles-sont-les-positions-des-candidats-sur-le-nucleaire-0218b7f0-ee2e-11f1-abac-4b71c6510ef6), [Sfen – nucléaire](https://www.sfen.org/rgn/presidentielle-2027-au-colloque-de-lufe-les-grands-partis-listent-leurs-positions-sur-le-nucleaire/), [Sud Radio – Ukraine](https://www.sudradio.fr/politique/le-pen-melenchon-lisnard-quelle-est-la-position-des-candidats-sur-lukraine), [Touteleurope – Glucksmann](https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-puissante-de-raphael-glucksmann/), [Touteleurope – Attal](https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-souveraine-dans-le-programme-de-gabriel-attal/).
- Sites des candidats : [npolony.fr – 15 mesures](https://www.npolony.fr/projet/mesures), [La France humaniste – Réussir à nouveau](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/), [Nouvelle Énergie – programme 2027](https://www.unenouvelleenergie.fr/notre-programme/), [Révolution permanente – campagne Kazib](https://www.revolutionpermanente.fr/Anasse-Kazib-2027-decouvre-la-campagne-et-rejoins-les-assemblees-ouvertes-partout-en-France), [NPA-R – présidentielles 2027](https://npa-revolutionnaires.org/presidentielles2027/), [Lutte ouvrière – campagne Arthaud](https://lutte-ouvriere.org/portail/journal/presidentielle-2027-soutenez-campagne-nathalie-arthaud-196575.html), [dupontaignan.fr – discours de rentrée](https://www.dupontaignan.fr/actualite/liberons-la-france-%C2%B7-discours-de-rentree-de-nicolas-dupont-aignan/), [delphinebatho.fr](https://www.delphinebatho.fr/), [UPR – Asselineau 2027](https://upr.fr/actualites/francois-asselineau-en-2027-je-serai-le-seul-candidat-a-la-presidence-de-la-republique-francaise).
- Recensement des candidatures et programmes cités : [Hémicycle – candidats déclarés](https://hemicycle-france.fr/presidentielle-2027/candidats-declares), [Hémicycle – programmes comparés](https://hemicycle-france.fr/presidentielle-2027/programmes).
- Comparateurs (à recouper) : [votons-2027.fr](https://votons-2027.fr/candidats), [France-Vote](https://www.france-vote.fr/), [MonVote2027](https://monvote2027.fr/candidats), [Repère 2027](https://repere2027.fr/programmes/fiscalite/), [Concorde 2027](https://concorde-2027.fr/programmes/sujet/impot-fortune), [isoloir2027 – RIC](https://isoloir2027.fr/positions/ric), [lhemicycle – institutions](https://lhemicycle.com/theme/institutions/).
