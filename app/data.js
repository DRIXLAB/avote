/*
 * FICHIER GÉNÉRÉ par scripts/construire.js à partir du dossier donnees/ : ne pas le modifier à la main.
 * Pour mettre à jour une position, une question ou un candidat, voir donnees/LISEZMOI.md.
 */
window.AVOTE_DATA = {
 "miseAJour": "12 décembre 2026",
 "themes": [
  {
   "id": "travail",
   "nom": "Travail et retraites"
  },
  {
   "id": "economie",
   "nom": "Finances publiques et impôts"
  },
  {
   "id": "industrie",
   "nom": "Industrie, commerce et agriculture"
  },
  {
   "id": "vie",
   "nom": "Logement, énergie et pouvoir d'achat"
  },
  {
   "id": "services",
   "nom": "Santé et éducation"
  },
  {
   "id": "immigration",
   "nom": "Immigration"
  },
  {
   "id": "securite",
   "nom": "Sécurité et justice"
  },
  {
   "id": "societe",
   "nom": "Société et libertés"
  },
  {
   "id": "monde",
   "nom": "Europe, défense et international"
  },
  {
   "id": "environnement",
   "nom": "Environnement"
  },
  {
   "id": "democratie",
   "nom": "Démocratie et institutions"
  }
 ],
 "questions": [
  {
   "id": "smic",
   "theme": "travail",
   "titre": "Salaire minimum",
   "a": "Le SMIC devrait continuer d'évoluer au rythme actuel, pour préserver l'emploi.",
   "b": "Le SMIC devrait être nettement augmenté, pour améliorer le pouvoir d'achat.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "indexsal",
   "theme": "travail",
   "titre": "Évolution des salaires",
   "a": "Les salaires devraient être fixés par la négociation dans les entreprises et les branches, sans indexation automatique.",
   "b": "Les salaires devraient être automatiquement indexés sur la hausse des prix.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "temps",
   "theme": "travail",
   "titre": "Durée du travail",
   "a": "La durée du travail devrait rester la même ou augmenter, pour produire davantage.",
   "b": "La durée du travail devrait baisser sans perte de salaire, pour mieux partager l'emploi.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "licen",
   "theme": "travail",
   "titre": "Licenciements",
   "a": "Les entreprises devraient pouvoir licencier dans le cadre du droit actuel, pour s'adapter.",
   "b": "Les licenciements devraient être interdits dans les entreprises qui font des bénéfices, pour protéger l'emploi.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "chomage",
   "theme": "travail",
   "titre": "Assurance chômage",
   "a": "L'assurance chômage devrait être plus protectrice : durées et montants d'indemnisation rétablis ou améliorés.",
   "b": "Les règles de l'assurance chômage devraient être durcies (durées plus courtes, allocations plafonnées), pour inciter à reprendre un emploi.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "rsa",
   "theme": "travail",
   "titre": "Minima sociaux",
   "aide": "Le RSA est le principal minimum social pour les personnes sans revenu.",
   "a": "Les minima sociaux devraient être revalorisés et versés sans contrepartie d'activité.",
   "b": "Les minima sociaux devraient être conditionnés à une activité et plafonnés, pour que le travail rapporte toujours davantage.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "r62",
   "theme": "travail",
   "titre": "Âge de départ à la retraite",
   "aide": "Il est fixé à 64 ans depuis la réforme de 2023.",
   "a": "L'âge de départ devrait rester à 64 ans ou être reculé, pour équilibrer le système.",
   "b": "L'âge de départ devrait revenir à 62 ans ou moins, pour partir plus tôt.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "capi",
   "theme": "travail",
   "titre": "Financement des retraites",
   "a": "Les retraites devraient rester financées par les cotisations des actifs (répartition).",
   "b": "Une part de chaque retraite devrait être obligatoirement épargnée et placée (capitalisation).",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "depense",
   "theme": "economie",
   "titre": "Dépenses publiques",
   "a": "L'État devrait maintenir ou augmenter ses dépenses, pour financer les services publics.",
   "b": "L'État devrait réduire fortement ses dépenses, pour diminuer la dette.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "fonct",
   "theme": "economie",
   "titre": "Agents publics",
   "a": "Le nombre d'agents publics devrait être maintenu ou augmenté, pour renforcer les services.",
   "b": "Le nombre d'agents publics devrait diminuer, pour alléger les dépenses.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "impent",
   "theme": "economie",
   "titre": "Impôts des entreprises",
   "a": "Les impôts et cotisations des entreprises devraient être maintenus, pour financer l'action publique.",
   "b": "Les impôts et cotisations des entreprises devraient baisser fortement, pour soutenir l'activité.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "isf",
   "theme": "economie",
   "titre": "Imposition du patrimoine",
   "a": "La fiscalité du patrimoine devrait être maintenue ou allégée, pour encourager l'investissement.",
   "b": "Les patrimoines les plus élevés devraient être davantage imposés, pour réduire les inégalités.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "succ",
   "theme": "economie",
   "titre": "Héritage",
   "a": "Les droits de succession devraient être maintenus, voire augmentés sur les plus gros héritages.",
   "b": "Les droits de succession devraient être allégés, notamment entre parents et enfants.",
   "axe": "eco",
   "sens": 1
  },
  {
   "id": "nation",
   "theme": "industrie",
   "titre": "Secteurs stratégiques",
   "a": "Des secteurs comme l'énergie, les autoroutes ou les banques peuvent être gérés par le privé, sous contrôle de l'État.",
   "b": "L'État devrait reprendre le contrôle direct de secteurs comme l'énergie, les autoroutes ou les banques.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "protec",
   "theme": "industrie",
   "titre": "Commerce international",
   "a": "La France devrait continuer à commercer librement et à signer des accords de libre-échange.",
   "b": "La France devrait protéger davantage sa production : droits de douane, refus de nouveaux accords."
  },
  {
   "id": "prixagri",
   "theme": "industrie",
   "titre": "Revenus agricoles",
   "a": "Les prix agricoles devraient rester fixés par le marché et la négociation entre producteurs et distributeurs.",
   "b": "L'État devrait garantir aux agriculteurs des prix planchers couvrant leurs coûts de production.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "ia",
   "theme": "industrie",
   "titre": "Intelligence artificielle",
   "a": "Le développement de l'intelligence artificielle et des centres de données devrait être fortement encouragé, pour ne pas prendre de retard.",
   "b": "Le développement de l'intelligence artificielle et des centres de données devrait être davantage encadré ou taxé, pour ses effets sur l'emploi, l'énergie et l'eau."
  },
  {
   "id": "loyers",
   "theme": "vie",
   "titre": "Loyers",
   "aide": "Aujourd'hui, l'encadrement des loyers existe dans certaines villes volontaires.",
   "a": "Le contrôle des loyers devrait être supprimé, ou laissé au choix des villes, pour encourager l'offre de logements.",
   "b": "Les loyers devraient être encadrés, voire gelés, sur tout le territoire.",
   "axe": "eco",
   "sens": -1
  },
  {
   "id": "taxener",
   "theme": "vie",
   "titre": "Taxes sur l'énergie",
   "a": "Les taxes sur l'électricité, le gaz et les carburants devraient être maintenues, pour financer le budget et la transition.",
   "b": "Les taxes sur l'électricité, le gaz et les carburants devraient baisser nettement, pour le pouvoir d'achat."
  },
  {
   "id": "marchelec",
   "theme": "vie",
   "titre": "Prix de l'électricité",
   "aide": "Le prix de l'électricité dépend en partie d'un marché commun aux pays européens.",
   "a": "La France devrait rester dans le marché européen de l'électricité, en le réformant avec ses partenaires si besoin.",
   "b": "La France devrait fixer elle-même ses prix de l'électricité, selon ses propres coûts de production, quitte à sortir du marché européen."
  },
  {
   "id": "medecins",
   "theme": "services",
   "titre": "Accès aux médecins",
   "a": "Les médecins devraient rester libres de s'installer où ils le souhaitent, avec des incitations dans les zones qui en manquent.",
   "b": "L'installation des médecins devrait être régulée, ou des années d'exercice imposées dans les zones qui en manquent."
  },
  {
   "id": "uniforme",
   "theme": "services",
   "titre": "Tenue à l'école",
   "a": "La tenue des élèves devrait rester libre, dans le respect du règlement intérieur.",
   "b": "Une tenue commune (uniforme) devrait être généralisée à l'école.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "parcoursup",
   "theme": "services",
   "titre": "Accès à l'enseignement supérieur",
   "aide": "Parcoursup est la plateforme nationale d'admission dans l'enseignement supérieur.",
   "a": "La sélection à l'entrée de l'enseignement supérieur (Parcoursup) devrait être conservée, quitte à l'améliorer.",
   "b": "Parcoursup devrait être supprimé, avec davantage de places pour que chaque bachelier accède à la filière de son choix."
  },
  {
   "id": "immig",
   "theme": "immigration",
   "titre": "Niveau d'immigration",
   "a": "L'immigration légale devrait rester à son niveau actuel, ou être facilitée là où l'économie en a besoin.",
   "b": "L'immigration légale devrait être fortement réduite.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "sol",
   "theme": "immigration",
   "titre": "Accès à la nationalité",
   "aide": "Aujourd'hui, un enfant né en France de parents étrangers peut devenir français à sa majorité, sous conditions de résidence.",
   "a": "Être né et avoir grandi en France devrait continuer de permettre de devenir français.",
   "b": "Être né en France ne devrait plus suffire pour devenir français (fin du droit du sol).",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "ame",
   "theme": "immigration",
   "titre": "Soins des étrangers sans titre de séjour",
   "aide": "L'Aide médicale d'État prend en charge les soins des étrangers en situation irrégulière.",
   "a": "L'Aide médicale d'État devrait être maintenue.",
   "b": "L'Aide médicale d'État devrait être supprimée ou limitée aux urgences.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "prefnat",
   "theme": "immigration",
   "titre": "Logement social et aides",
   "a": "Les étrangers en situation régulière devraient avoir les mêmes droits que les Français.",
   "b": "Les Français devraient être prioritaires sur les étrangers.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "regul",
   "theme": "immigration",
   "titre": "Étrangers sans titre de séjour",
   "a": "Les étrangers sans titre de séjour qui travaillent, étudient ou ont des enfants scolarisés devraient pouvoir être régularisés.",
   "b": "Les régularisations d'étrangers entrés ou restés illégalement devraient être supprimées ou rester très exceptionnelles.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "regroup",
   "theme": "immigration",
   "titre": "Regroupement familial",
   "aide": "Le regroupement familial permet à un étranger installé en France de faire venir son conjoint et ses enfants.",
   "a": "Le regroupement familial devrait être maintenu dans ses conditions actuelles, voire facilité.",
   "b": "Le regroupement familial devrait être fortement restreint ou suspendu.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "refimm",
   "theme": "immigration",
   "titre": "Décider de la politique migratoire",
   "a": "Elle devrait être décidée par le Parlement et le gouvernement, comme les autres politiques.",
   "b": "Elle devrait être soumise directement aux citoyens par référendum."
  },
  {
   "id": "prisons",
   "theme": "securite",
   "titre": "Réponse aux délits et aux crimes",
   "a": "La priorité devrait aller à la prévention, à la réinsertion et aux peines alternatives.",
   "b": "La priorité devrait aller à des peines plus sévères et à davantage de places de prison.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "mineurs",
   "theme": "securite",
   "titre": "Mineurs délinquants",
   "a": "La justice des mineurs devrait rester distincte de celle des adultes et privilégier l'éducation.",
   "b": "Les mineurs délinquants devraient être jugés plus vite et plus sévèrement, avec moins d'atténuation de peine liée à l'âge.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "cannabis",
   "theme": "societe",
   "titre": "Cannabis",
   "a": "Le cannabis devrait rester interdit.",
   "b": "Le cannabis devrait être légalisé, avec une vente encadrée par l'État.",
   "axe": "soc",
   "sens": -1
  },
  {
   "id": "finvie",
   "theme": "societe",
   "titre": "Fin de vie",
   "a": "La loi ne devrait pas autoriser l'aide active à mourir ; la priorité doit aller aux soins palliatifs.",
   "b": "Un malade en fin de vie devrait pouvoir demander une aide active à mourir, sous conditions strictes.",
   "axe": "soc",
   "sens": -1
  },
  {
   "id": "surveil",
   "theme": "societe",
   "titre": "Surveillance de l'espace public",
   "a": "La reconnaissance faciale devrait être interdite dans l'espace public, pour protéger les libertés.",
   "b": "La police devrait pouvoir utiliser la reconnaissance faciale dans l'espace public, au moins dans certaines situations.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "frexit",
   "theme": "monde",
   "titre": "Union européenne",
   "a": "La France devrait rester membre de l'Union européenne.",
   "b": "La France devrait quitter l'Union européenne, ou consulter les Français sur une sortie."
  },
  {
   "id": "eurofed",
   "theme": "monde",
   "titre": "Avenir de l'Europe",
   "a": "Les États devraient garder la main et l'Union européenne avoir moins de pouvoirs.",
   "b": "L'Union européenne devrait être plus intégrée : défense commune, emprunt commun, décisions à la majorité."
  },
  {
   "id": "otan",
   "theme": "monde",
   "titre": "OTAN",
   "a": "La France devrait rester pleinement membre de l'OTAN.",
   "b": "La France devrait quitter l'OTAN, ou au moins son commandement militaire intégré."
  },
  {
   "id": "ukraine",
   "theme": "monde",
   "titre": "Guerre en Ukraine",
   "a": "La France devrait réduire son aide militaire et pousser avant tout à une négociation.",
   "b": "La France devrait maintenir ou renforcer son aide militaire à l'Ukraine."
  },
  {
   "id": "defense",
   "theme": "monde",
   "titre": "Budget des armées",
   "a": "Le budget des armées devrait rester proche de son niveau actuel.",
   "b": "Le budget des armées devrait atteindre 3 % de la richesse nationale ou plus."
  },
  {
   "id": "nucle",
   "theme": "environnement",
   "titre": "Nucléaire",
   "a": "La France devrait réduire progressivement la part du nucléaire.",
   "b": "La France devrait construire de nouveaux réacteurs nucléaires."
  },
  {
   "id": "enr",
   "theme": "environnement",
   "titre": "Éolien et solaire",
   "a": "L'éolien et le solaire devraient être limités, en raison de leur coût et de leur impact sur les paysages.",
   "b": "L'éolien et le solaire devraient être développés massivement.",
   "axe": "soc",
   "sens": -1
  },
  {
   "id": "taxeco",
   "theme": "environnement",
   "titre": "Fiscalité écologique",
   "a": "Les taxes sur les activités polluantes ne devraient pas augmenter, pour préserver le pouvoir d'achat.",
   "b": "Les activités les plus polluantes devraient être davantage taxées, pour réduire les émissions.",
   "axe": "soc",
   "sens": -1
  },
  {
   "id": "pesti",
   "theme": "environnement",
   "titre": "Pesticides",
   "a": "Les pesticides autorisés devraient le rester tant qu'il n'existe pas d'alternative pour les agriculteurs.",
   "b": "Le glyphosate devrait être interdit et l'agriculture sortir des pesticides de synthèse.",
   "axe": "soc",
   "sens": -1
  },
  {
   "id": "zfe",
   "theme": "environnement",
   "titre": "Circulation dans les grandes villes",
   "aide": "Les zones à faibles émissions (ZFE) limitent l'accès des véhicules les plus polluants à certaines agglomérations.",
   "a": "Les zones à faibles émissions devraient être maintenues, pour réduire la pollution de l'air.",
   "b": "Les zones à faibles émissions devraient être supprimées ou suspendues, car elles pénalisent les ménages qui ne peuvent pas changer de véhicule.",
   "axe": "soc",
   "sens": 1
  },
  {
   "id": "vierep",
   "theme": "democratie",
   "titre": "Constitution",
   "a": "La Constitution actuelle devrait être conservée, quitte à la modifier sur certains points.",
   "b": "Une nouvelle Constitution devrait être rédigée."
  },
  {
   "id": "ric",
   "theme": "democratie",
   "titre": "Référendum",
   "a": "Les référendums devraient rester à l'initiative du président ou des parlementaires, comme aujourd'hui.",
   "b": "Les citoyens devraient pouvoir déclencher eux-mêmes un référendum, par pétition."
  },
  {
   "id": "propor",
   "theme": "democratie",
   "titre": "Élection des députés",
   "a": "Les députés devraient rester élus au scrutin majoritaire, un par circonscription.",
   "b": "Les députés devraient être élus à la proportionnelle, au moins en partie."
  },
  {
   "id": "voteblanc",
   "theme": "democratie",
   "titre": "Vote blanc",
   "a": "Les votes blancs devraient continuer à être comptés à part, sans effet sur le résultat.",
   "b": "Le vote blanc devrait être reconnu comme un suffrage exprimé."
  },
  {
   "id": "nbparl",
   "theme": "democratie",
   "titre": "Nombre de parlementaires",
   "a": "Le nombre de députés et de sénateurs devrait être maintenu, pour bien représenter les territoires.",
   "b": "Le nombre de parlementaires devrait être réduit."
  }
 ],
 "candidats": [
  {
   "id": "arthaud",
   "nom": "Nathalie Arthaud",
   "parti": "Lutte ouvrière",
   "site": "https://www.nathalie-arthaud.info/",
   "resume": "« Le camp des travailleurs » : hausse générale des salaires (minimum de 2 000 à 2 200 € net selon les sources), salaires, pensions et allocations indexés sur les prix, interdiction des licenciements sous peine de réquisition, partage du travail entre tous sans perte de salaire.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.nathalie-arthaud.info/",
     "note": "Salaires, pensions et allocations indexés sur les prix."
    },
    "temps": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "licen": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "chomage": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "capi": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Budget et dette payés par les profits patronaux, embauches massives dans les services publics (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "fonct": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Des centaines de milliers d'embauches dans les hôpitaux, Ehpad, écoles et transports publics (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Faire reposer la fiscalité sur les profits du capital, réquisitionner les profits (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Fiscalité reposant exclusivement sur la classe riche (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Expropriation sans indemnité des grands groupes, à commencer par le pétrole et l'armement (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "loyers": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "immig": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Liberté de circulation et d'installation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Régularisation de tous les sans-papiers (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "cannabis": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Dépénalisation du cannabis (consommateurs et vendeurs) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "finvie": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "Permettre le suicide assisté et l'euthanasie avec garde-fous (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "surveil": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "defense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",
     "note": "« non à la course à l'armement » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "asselineau",
   "nom": "François Asselineau",
   "parti": "Union populaire républicaine",
   "site": "https://upr.fr/",
   "resume": "Sortie immédiate de l'UE par l'article 50, de l'euro et de l'OTAN, retour au franc. SMIC augmenté de 24 % sur le quinquennat. Budget de la police +20 %, défense à 3 % du PIB. Opposé à l'aide à l'Ukraine.",
   "positions": {
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Sanctionner l'inactivité choisie."
    },
    "r62": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "capi": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Répartition inscrite dans la Constitution (programme 2022, toujours en ligne)."
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "27 Md€ d'économies par an sans toucher aux prestations."
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Charges patronales des PME -50 %."
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Droits de succession -5 points sous 300 000 €."
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Renationalisation de grandes entreprises (énergie, autoroutes…)."
    },
    "protec": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2017",
     "note": "Prix minimum de viabilité (programme 2017)."
    },
    "taxener": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Critique des impôts indirects (TVA, TICPE)."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "medecins": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Majoration de 20 % des actes en désert médical."
    },
    "immig": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Coup d'arrêt à l'immigration subie, sortie de Schengen."
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Regroupement familial soumis à référendum."
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Référendum sur regroupement familial et droit du sol."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Peines planchers pour récidivistes."
    },
    "frexit": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "eurofed": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "pesti": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "Interdire le glyphosate."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/",
     "note": "La reconnaissance du vote blanc."
    },
    "nbparl": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme/programme-2022",
     "note": "-35 % de parlementaires."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "attal",
   "nom": "Gabriel Attal",
   "parti": "Renaissance",
   "site": "https://attalpresident.fr/",
   "resume": "Quatre priorités : école, travail et salaires, maîtrise des frontières, intelligence artificielle. Déficit sous 3 %, pas de hausse d'impôts, 100 000 postes publics en moins. « Constitution du travail », 13e mois pour les classes moyennes. Immigration de travail à points et quotas annuels. Europe plus intégrée entre États volontaires, soutien militaire à l'Ukraine, relance du nucléaire. Journée référendaire annuelle.",
   "positions": {
    "smic": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Réforme de l'assurance chômage pour financer."
    },
    "rsa": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "capi": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "fonct": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "impent": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Refuser le traité Mercosur."
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Prix planchers indexés sur les coûts de production."
    },
    "ia": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "L'intelligence artificielle parmi ses quatre priorités."
    },
    "loyers": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxener": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "uniforme": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "L'uniforme au collège et au lycée."
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Faire de Parcoursup un vrai outil d'accompagnement."
    },
    "immig": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Aucune régularisation massive."
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Durci par allongement de la durée de résidence."
    },
    "refimm": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Comparution immédiate, fin de l'excuse de minorité automatique."
    },
    "cannabis": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxeco": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nbparl": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Le nombre de parlementaires serait réduit."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "batho",
   "nom": "Delphine Batho",
   "parti": "Génération écologie",
   "site": "https://www.delphinebatho.fr/",
   "resume": "La décroissance au cœur du projet : sortie des énergies fossiles, division par deux de la consommation d'énergie, sortie du nucléaire civil vers 2040-2045, priorité aux renouvelables. Réduction de la production dans les secteurs les plus polluants (mode jetable, aviation low cost, agro-industrie). Réduction du temps de travail. Sortie des pesticides de synthèse, interdiction du glyphosate et des néonicotinoïdes.",
   "positions": {
    "temps": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ia": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://delphinebatho.fr/priorites/",
     "note": "Réguler l'intelligence artificielle (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "medecins": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://delphinebatho.fr/priorites/",
     "note": "Loi pour réguler l'installation des médecins (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "pesti": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://delphinebatho.fr/priorites/",
     "note": "Retrait immédiat des pesticides cancérigènes et perturbateurs endocriniens, aides agricoles conditionnées au bio (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "zfe": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "becht",
   "nom": "Olivier Becht",
   "parti": "Le Projet France (sans étiquette)",
   "site": "https://becht2027.fr/",
   "resume": "Député du Haut-Rhin et ancien ministre du Commerce extérieur, candidat déclaré le 24 septembre 2026, « à l'extrême centre ». Propose une Confédération européenne de 6 à 10 États (défense, diplomatie, budget propre), un fonds souverain « Fonds Marianne », un « CDI universel » remplaçant assurance chômage, RSA et aides au logement, une retraite à points avec âge de départ choisi, le remplacement de Parcoursup par une épreuve d'entrée, un référendum d'initiative citoyenne et la reconnaissance du vote blanc, une immigration choisie avec un nombre de titres fixé chaque année par le Parlement.",
   "miseAJour": "2026-12-12",
   "positions": {
    "r62": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Retraite à points : chacun choisit l'âge de son départ après un nombre de trimestres ; « allongement inévitable de la vie active » compensé par 12 mois sabbatiques (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "« Le taux des impôts n'augmentera pas, mais ne baissera pas non plus » (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Rabot de 50 milliards sur toutes les dépenses et retour à l'équilibre en moins de 7 ans (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Mesures miroirs : tout produit importé doit respecter les normes imposées aux producteurs français ; rachat des entreprises stratégiques par des puissances étrangères interdit (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Parcoursup supprimé mais remplacé par une épreuve propre à chaque spécialité conditionnant l'entrée dans le supérieur, places ajustées aux besoins de l'emploi : la sélection demeure (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Une faculté de médecine dans presque chaque département pour fixer les médecins là où ils étudient, plutôt que de les contraindre (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Critères resserrés et nombre limité de titres fixé chaque année par le Parlement ; agence de recrutement des talents (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Titres de vie familiale encadrés, regroupement familial limité hors Union européenne (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "prisons": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Peines de prison courtes, petites prisons modulaires, remises de peine réformées, centres de redressement encadrés par des militaires (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "eurofed": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Confédération européenne de 6 à 10 États avec défense, diplomatie commune, budget propre et Parlement élu à la proportionnelle (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "defense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Armée de Terre portée à 150 000 hommes, 300 avions de combat, deuxième porte-avions (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Développement massif de la production électrique, nucléaire et renouvelable, 150 milliards d'investissement (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Développement massif de la production électrique, nucléaire et renouvelable (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Plan « Ambition Phyto Zéro » avec les agriculteurs pour se passer des pesticides d'ici 10 ans (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Référendum d'initiative citoyenne sur tout sujet de l'article 34, à partir des signatures de 2 % du corps électoral (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/le-livre/",
     "note": "Vote blanc reconnu : s'il atteint la moitié des votants, l'élection est annulée et rejouée (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    }
   }
  },
  {
   "id": "bertrand",
   "nom": "Xavier Bertrand",
   "parti": "Nous France",
   "site": "https://www.nousfrance.fr/",
   "resume": "Candidat indépendant. Baisse des impôts de production financée par la réduction des dépenses, refus de l'ISF. Quotas d'immigration fixés par le Parlement, révision constitutionnelle par référendum, fin du droit du sol, expulsion des étrangers condamnés. Retraite : système mixte répartition et capitalisation (âge de départ : sources divergentes). Contre la proportionnelle intégrale. Programme complet pas encore publié.",
   "positions": {
    "smic": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Heures travaillées au-delà de 35 h sans impôt ni charges sociales (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "fonct": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "medecins": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Opposé à l'idée de « déplacer » les jeunes médecins ; propose des assistants administratifs financés par le département (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ame": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Supprimer l'AME pour les adultes, limitée aux soins urgents et vitaux (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prefnat": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Abroger la circulaire de régularisation de 2012 : aucun étranger entré illégalement ne pourra être régularisé (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Conditionner la venue du conjoint à un « passeport républicain » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "prisons": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Majorité pénale dès 15 ans, avec les mêmes sanctions possibles que pour un adulte (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "cannabis": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Appliquer la loi Leonetti et développer les soins palliatifs partout (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "enr": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Limiter le développement des éoliennes, favorable au photovoltaïque hors terres agricoles (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/vision/",
     "note": "Transition écologique sans faire payer les classes moyennes et populaires, pas de taxation des voitures électriques (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "propor": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "branco",
   "nom": "Juan Branco",
   "parti": "Les Ruches",
   "site": "https://ruches.org/",
   "resume": "Projet des « Ruches » : sortie de l'Union européenne, de l'euro et de l'OTAN, nationalisation de la distribution d'électricité, de l'eau et d'un pôle public de l'armement, rétablissement de l'ISF, RSA sans condition dès 18 ans, prix planchers agricoles, peines réellement exécutées, référendums et révocation des élus à l'initiative des citoyens.",
   "positions": {
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "SMIC déconcentré, avec un seuil national relevé à 1 500 € net (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Dégressivité des allocations chômage dès la première année, caisse de sécurité professionnelle (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "rsa": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "RSA sans condition, versé automatiquement et étendu dès 18 ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Baisse des cotisations sociales sur les salaires financée par une TVA sociale (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Rétablissement de l'ISF (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Fin des droits de succession pour 90 % des foyers, taxation très forte au-delà de 40 millions d'euros (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Nationalisation de la distribution d'électricité et de l'eau, pôle public de l'armement (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Blocage des négociations de traités de libre-échange, taxe kilométrique aux frontières (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Rétablissement des prix planchers garantis (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Fin de la concurrence dans le secteur énergétique (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Regroupement familial soumis à conditions (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« fin du modèle Badinter » : peines réelles, exécution des courtes peines (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "cannabis": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Monopoles d'État sur la distribution d'alcool, de tabac et de toute autre drogue (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Sortie de l'Union européenne et de l'euro (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Sortie de l'OTAN (commandement intégré ou traité) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Construction de 14 EPR2 (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Interdiction en cinq ans des pesticides cancérogènes de catégorie 1 et des perturbateurs endocriniens (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Application publique pour proposer des référendums et des révocations à toutes les échelles (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "dubuisson",
   "nom": "Emmanuel Dubuisson",
   "parti": "Sans étiquette",
   "site": "https://dubuisson2027.fr/",
   "resume": "Chef d'entreprise, candidat sans étiquette déclaré en juin 2026 (« La paix pour les Français »). Programme surtout méthodologique : hausse du salaire net et participation étendue à tous les salariés, allègement des charges en échange de la suppression des aides publiques aux entreprises, administration simplifiée, parquet national de probité publique, consultation des Français sur les décisions essentielles. Peu de positions précises sur les sujets du questionnaire.",
   "miseAJour": "2026-12-12",
   "positions": {
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://dubuisson2027.fr/projet",
     "note": "Allègement des charges fiscales et sociales, en contrepartie de la suppression des aides publiques aux entreprises ; « fiscalité faible » (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "fonct": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://dubuisson2027.fr/projet",
     "note": "« Réorganiser le travail public, pas le casser » : retirer les tâches inutiles plutôt que réduire les effectifs (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://dubuisson2027.fr/projet",
     "note": "Inscrire dans la Constitution un outil pour redonner la parole aux Français sur les décisions essentielles et obliger les assemblées à appliquer leur choix ; l'initiative citoyenne n'est pas précisée (texte relevé via votons-2027.fr)",
     "date": "2026-12-12"
    }
   }
  },
  {
   "id": "dupontaignan",
   "nom": "Nicolas Dupont-Aignan",
   "parti": "Debout la France",
   "site": "https://www.dupontaignan.fr/",
   "resume": "Baisse des prix de l'énergie (carburant −20 %, gaz −50 %), fonds de relocalisation de 4 Md€ par an, SMIC à 1 600 € net par baisse des cotisations salariales. RIC, réduction du nombre de parlementaires, suppression des régions. 10 000 policiers et 40 000 places de prison en plus. Fin du droit du sol par référendum, AME remplacée. Référendum sur l'appartenance à l'UE, paix négociée en Ukraine et refus de la financer. Contre l'aide à mourir.",
   "positions": {
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "temps": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Capital de 10 000 € par nouveau-né, bloqué jusqu'à la retraite dans un fonds public de capitalisation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "40 Md€ d'économies par an (agences, millefeuille administratif) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "isf": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Exclure la résidence principale de l'IFI (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer les droits de succession sur la résidence principale, doubler les plafonds de donation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Renationaliser les autoroutes sans indemnité, garder les barrages chez EDF (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ia": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "État stratège pour une IA française, visa « IA et Tech » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/actualite/communique-plan-de-sauvetage-pour-notre-agriculture/",
     "note": "Baisse des prix de l'énergie : carburant -20 %, gaz -50 %."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/actualite/communique-plan-de-sauvetage-pour-notre-agriculture/",
     "note": "Sortie immédiate du marché européen de l'électricité."
    },
    "uniforme": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Uniforme obligatoire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Réformer Parcoursup pour le rendre équitable et transparent (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ame": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "prefnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer les aides sociales non contributives pour les étrangers, préférence nationale dans les marchés publics (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer la régularisation des étrangers en situation irrégulière (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Limiter strictement le regroupement familial (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "refimm": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Mesures coercitives pour les mineurs délinquants violents (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "finvie": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "frexit": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "eurofed": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Sortir du commandement intégré de l'OTAN (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ukraine": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "EPR2 et petits réacteurs accélérés, nucléaire à 70 % minimum (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer les aides à l'éolien et au solaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Suppression définitive des ZFE (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/actualite/liberons-la-france-%c2%b7-discours-de-rentree-de-nicolas-dupont-aignan/",
     "note": "Reconnaissance du vote blanc."
    },
    "nbparl": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/",
     "note": "Réduction du nombre de parlementaires."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "glucksmann",
   "nom": "Raphaël Glucksmann",
   "parti": "Place publique (investi par PS, Place publique et GRS)",
   "site": "https://glucks2027.fr/",
   "resume": "Taxe Zucman et taxation des plus gros héritages pour financer une hausse des salaires nets. Abrogation de la réforme des retraites de 2023 (âge de départ à confirmer). Fonds européen de défense de 500 Md€ financé par emprunt commun, fin du veto, dissuasion nucléaire française étendue à l'UE, forte hausse de l'aide militaire à l'Ukraine. Prolongation du parc nucléaire existant, nouveaux EPR2 seulement après examen de la Cour des comptes.",
   "positions": {
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "SMIC à 1 600 € net dans les deux ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Abroger la réforme de l'assurance chômage (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "rsa": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Recruter là où les besoins sont criants, revaloriser les agents (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Effort fiscal ciblé sur les grands groupes, suppression des avantages fiscaux injustifiés (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Mesures miroirs aux importations agricoles, opposition au Mercosur (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Prix planchers rémunérateurs pour les agriculteurs (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ia": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://glucks2027.fr/revolution-ecologique/souverainete/",
     "note": "Maîtriser les installations de data centers."
    },
    "loyers": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxener": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Fixer une partie de la facture sur le coût de production français, dans le cadre européen (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Repenser Parcoursup par une concertation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Créer des voies légales d'immigration de travail (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Faciliter la régularisation des travailleurs sans papiers (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Lutter contre la surpopulation carcérale en adaptant les peines, prisons dignes (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "mineurs": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nucle": {
     "valeur": 0,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Grand plan d'investissement dans toutes les énergies renouvelables (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://glucks2027.fr/revolution-ecologique/200-milliards/",
     "note": "Fin des exonérations kérosène vols intérieurs, taxe billets d'avion."
    },
    "pesti": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Interdire les pesticides les plus néfastes, dont le glyphosate (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "zfe": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
     "note": "Convention citoyenne préparant une assemblée constituante pour changer la Constitution (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "kazib",
   "nom": "Anasse Kazib",
   "parti": "Révolution permanente",
   "site": "https://anasse2027.fr/",
   "resume": "SMIC à 2 000 € et indexation de tous les salaires sur l'inflation, retraite à 60 ans, interdiction des licenciements et des suppressions d'emplois. Affrontement avec le « patronat radicalisé » et l'impérialisme français.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Indexation de tous les salaires sur l'inflation."
    },
    "temps": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Semaine de 28 heures sans baisse de salaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "chomage": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Revalorisation de toutes les allocations, allocation universelle au niveau du SMIC (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Retraites financées par un impôt sur le grand patronat, pas de capitalisation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Investissements massifs dans les services publics (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Suppression des aides publiques aux grandes entreprises, impôt très progressif sur le capital (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Rétablissement de l'impôt sur les grandes fortunes (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Expropriation des secteurs stratégiques (énergie, transports, banques, santé) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "loyers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Plafonnement et gel des loyers."
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Abrogation de Parcoursup."
    },
    "immig": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Liberté de circulation et d'installation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Régularisation de tous les sans-papiers."
    },
    "regroup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "cannabis": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Légaliser, sous contrôle de l'État, le cannabis et les autres stupéfiants (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "surveil": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "defense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "« pas un euro pour la guerre » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "vierep": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Fin de la Ve République, assemblée unique (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "labib",
   "nom": "Selma Labib",
   "parti": "NPA-Révolutionnaires",
   "site": "https://npa-revolutionnaires.org/presidentielles2027/",
   "resume": "Hausse de 400 € net pour tous, aucun revenu (salaire, allocation, pension) sous 2 000 € net, échelle mobile des salaires, interdiction des licenciements. Campagne en duo avec Gaël Quirante.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/presidentielles2027/",
     "note": "Échelle mobile des salaires."
    },
    "temps": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Réduction du temps de travail sans perte de salaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "chomage": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "capi": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Suppression des allègements de cotisations des entreprises, impôt fortement progressif sur les bénéfices (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Suppression des niches pour les grandes fortunes, impôt fortement progressif (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Socialisation des grandes entreprises et des banques, sans indemnité (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "loyers": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxener": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Suppression de la TVA et des taxes sur les carburants (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "parcoursup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/samedi-28-novembre-conference-de-presse-et-meeting-du-npa-r-de-lancement-de-campagne-selma-labib-une-candidate-ouvriere-et-revolutionnaire-pour-en-finir-avec-le-capitalisme",
     "note": "Dénonce la sélection sociale de Parcoursup."
    },
    "immig": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Ouverture des frontières, liberté de circulation et d'installation (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/votez-et-faites-voter-pour-les-listes-ouvrieres-et-revolutionnaires-pour-que-les-travailleuses-et-travailleurs-decident-de-tout",
     "note": "Régularisation de tous les sans-papiers."
    },
    "regroup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
     "note": "Arrêt du fichage et des technologies de surveillance (drones, analyse automatique des comportements) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "defense": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "lalanne",
   "nom": "Francis Lalanne (avec Dieudonné)",
   "parti": "France Libre",
   "site": "https://dieudolalanne2027.com/",
   "resume": "Souveraineté nationale, Frexit, sortie de l'OTAN, référendum d'initiative citoyenne et démocratie plus directe, réforme de la justice. Peu de mesures précises publiées.",
   "positions": {
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Baisse drastique des charges des TPE, PME et artisans.",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Nationalisations, récupération du patrimoine national cédé au privé.",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Baisse radicale des impôts et surtout des taxes sur les carburants.",
     "date": "2026-12-12"
    },
    "surveil": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Refus du contrôle social et du « flicage systématique ».",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Frexit organisé, sortie de l'Union européenne.",
     "date": "2026-12-12"
    },
    "eurofed": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Sortie de l'Union européenne et retour au franc.",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Sortie de l'OTAN.",
     "date": "2026-12-12"
    },
    "ukraine": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Fin des subventions aux pays en guerre.",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "Création d'une assemblée constituante.",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://dieudolalanne2027.com/programme/",
     "note": "RIC en toutes matières inscrit dans la Constitution.",
     "date": "2026-12-12"
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "lepen",
   "nom": "Marine Le Pen",
   "parti": "Rassemblement national",
   "site": "https://marinelepen.com/",
   "resume": "Priorité nationale inscrite dans la Constitution, référendum sur l'immigration et quotas votés par le Parlement, fin du droit du sol. Retraite modulée entre 60 et 62 ans. Plus de nucléaire et moratoire sur les renouvelables. Contribution nette au budget européen plafonnée. Coupure de l'aide financière à l'Ukraine, maintien d'une aide matérielle et maintien dans l'OTAN.",
   "positions": {
    "smic": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Pas de hausse imposée du SMIC : exonérer de cotisations patronales une hausse de 10 % des salaires jusqu'à 3 SMIC (page « 22 mesures » du RN) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "indexsal": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "depense": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Supprimer la CFE et les impôts de production, pas d'impôt sur les sociétés pendant 5 ans pour les entrepreneurs de moins de 30 ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 0,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Supprimer les impôts sur l'héritage direct pour les familles modestes et moyennes, exonérer les donations jusqu'à 100 000 € par enfant tous les dix ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Renationaliser les autoroutes (mais privatiser l'audiovisuel public) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/deplacements",
     "note": "Rejet des accords de libre-échange (Mercosur)."
    },
    "prixagri": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Garantir aux paysans des prix respectueux de leur travail et mettre fin aux marges abusives de la grande distribution (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ia": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxener": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/actualites/deplacement-a-bruxelles-pour-une-renaissance-europeenne",
     "note": "TVA énergie 5,5 %."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/actualites/deplacement-a-bruxelles-pour-une-renaissance-europeenne",
     "note": "La France fixera elle-même son prix intérieur."
    },
    "medecins": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Déserts médicaux : incitations financières fortes et maisons de santé, pas de régulation de l'installation annoncée (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "uniforme": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Uniforme au primaire et au collège (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ame": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Expulser systématiquement les clandestins (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Mettre fin au regroupement familial (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "Rétablir les peines planchers, supprimer réductions et aménagements de peine (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "mineurs": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "cannabis": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "taxeco": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "voteblanc": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nbparl": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "lisnard",
   "nom": "David Lisnard",
   "parti": "Nouvelle Énergie",
   "site": "https://www.unenouvelleenergie.fr/",
   "resume": "Dépense publique sous 50 % du PIB en dix ans (jusqu'à 200 Md€ d'économies par an), étage de retraite par capitalisation obligatoire, âge légal à 65 ans, suppression des droits de succession entre parents et enfants. Titres de séjour divisés par huit, suppression de l'AME, délit de séjour irrégulier rétabli. Défense au-delà de 3 % du PIB, maintien dans l'OTAN, soutien à l'Ukraine. Légalisation encadrée du cannabis. Contre l'aide à mourir.",
   "positions": {
    "smic": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/programme/reussir-une-nouvelle-ambition-francaise/",
     "note": "Réforme des conditions d'indemnisation du chômage."
    },
    "rsa": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "depense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "fonct": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nation": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ia": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "loyers": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "medecins": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "uniforme": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ame": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/programme/reussir-une-nouvelle-ambition-francaise/",
     "note": "Supprimer toute régularisation après entrée clandestine."
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/",
     "note": "Révision des conditions."
    },
    "prisons": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "mineurs": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/programme/reussir-une-nouvelle-ambition-francaise/",
     "note": "Justice des mineurs plus efficace."
    },
    "cannabis": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "finvie": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "frexit": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "eurofed": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nucle": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "enr": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/questions/",
     "note": "Supprimer les ZFE."
    },
    "propor": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "markovic",
   "nom": "Mira Markovic",
   "parti": "Parti animaliste",
   "site": "https://parti-animaliste.fr/mira-markovic-2027",
   "resume": "Candidate du Parti animaliste, centré sur la condition animale (sortie de l'élevage intensif, ministère de la Protection animale). Programme 2027 non publié à la date du relevé : les positions viennent du programme national de 2022.",
   "positions": {
    "pesti": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://parti-animaliste.fr/wp-content/uploads/2022/03/programme-national-2022.pdf",
     "note": "Programme national 2022 du Parti animaliste : interdiction des pesticides à moins d'un kilomètre des habitations, aides agricoles réservées aux exploitations sans pesticides (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://parti-animaliste.fr/wp-content/uploads/2022/03/programme-national-2022.pdf",
     "note": "Programme national 2022 : RIC législatif et abrogatoire en toutes matières (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "melenchon",
   "nom": "Jean-Luc Mélenchon",
   "parti": "La France insoumise",
   "site": "https://melenchon2027.fr/",
   "resume": "« L'Avenir en commun » : retraite à 60 ans avec 40 annuités, SMIC à 1 700 € net, ISF climatique et taxe Zucman. Assemblée constituante pour une VIe République, proportionnelle intégrale et RIC. Planification écologique et sortie du nucléaire. Sortie du commandement intégré de l'OTAN. Droit à l'aide à mourir.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2",
     "note": "Indexer les salaires sur l'inflation."
    },
    "temps": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1",
     "note": "Rétablir une assurance chômage protectrice."
    },
    "rsa": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "protec": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3",
     "note": "Prix planchers pour les agriculteurs."
    },
    "ia": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "loyers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3",
     "note": "Geler les loyers, encadrement partout."
    },
    "taxener": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3",
     "note": "Tarifs réglementés calculés sur coûts de production."
    },
    "medecins": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre4",
     "note": "Réguler l'installation des médecins."
    },
    "uniforme": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2",
     "note": "Mettre fin à l'expérimentation de l'uniforme."
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Abrogerons Parcoursup et Mon Master."
    },
    "immig": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "sol": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Rétablirons le droit du sol."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Régulariserons travailleurs, étudiants, parents."
    },
    "regroup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "mineurs": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2",
     "note": "Primauté de l'éducatif (ordonnance de 1945)."
    },
    "cannabis": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "surveil": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2",
     "note": "Fin des expérimentations comme la reconnaissance faciale."
    },
    "frexit": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 0,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre2",
     "note": "Fin des niches sur le kérosène, taxe kilométrique."
    },
    "pesti": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3",
     "note": "Moratoire sur les ZFE dans leur conception actuelle."
    },
    "vierep": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1",
     "note": "Reconnaître le vote blanc, vote obligatoire."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "mikolajczak",
   "nom": "Antoine Mikolajczak",
   "parti": "Équinoxe",
   "site": "https://parti-equinoxe.fr/",
   "resume": "Programme 2027 d'Équinoxe : taxe carbone redistribuée à 80 % aux ménages, proportionnelle avec ancrage territorial, vote blanc pris en compte, Sénat tiré au sort parmi les élus locaux, « pays » remplaçant départements et intercommunalités, prévention en santé et sécurité sociale de l'alimentation.",
   "positions": {
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Clauses de sauvegarde sanitaires, sociales et environnementales pour accéder au marché européen (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Taxer les énergies fossiles (carburant, fioul, gaz) selon leurs émissions, avec redistribution (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Taxe carbone dont 80 % reviennent chaque mois aux ménages (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Fin des dérogations d'urgence, respect des avis de l'Anses et des interdictions européennes (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "propor": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Députés élus à la proportionnelle avec ancrage territorial (scrutin mixte) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Vote blanc pris en compte dans la composition de l'Assemblée nationale (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "philippe",
   "nom": "Édouard Philippe",
   "parti": "Horizons",
   "site": "https://www.edouardphilippe.fr/",
   "resume": "« Croire en nous » : retraite à 65 ans et 45 annuités, environ 150 Md€ d'économies, règle d'or budgétaire, 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides en moins. Quotas d'immigration de travail et retour à environ 200 000 titres de séjour par an. Europe « combative », maintien dans l'OTAN, soutien militaire à l'Ukraine, relance du nucléaire. Contre la légalisation du cannabis et contre le RIC.",
   "positions": {
    "smic": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/comptes-publics",
     "note": "Limiter l'indemnisation à 12 mois pour les moins de 50 ans."
    },
    "rsa": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/comptes-publics",
     "note": "-30 % d'allocataires du RSA."
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "fonct": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "isf": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "succ": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "protec": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ia": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/intelligence-artificielle",
     "note": "Leader européen de la puissance de calcul."
    },
    "loyers": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/logement",
     "note": "Laisser aux maires le choix."
    },
    "taxener": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "medecins": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/sante",
     "note": "Une semaine par an obligatoire en zone sous-dotée."
    },
    "uniforme": {
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/ecole",
     "note": "Laissé au choix des chefs d'établissement."
    },
    "parcoursup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme",
     "note": "Division par deux de l'immigration légale."
    },
    "sol": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/immigration",
     "note": "Pas de régularisation massive, verrou Schengen."
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme",
     "note": "Moratoire sur le regroupement familial."
    },
    "refimm": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme",
     "note": "Peines planchers, 30 000 places de prison."
    },
    "mineurs": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/justice",
     "note": "Excuse de minorité levée pour le narcotrafic."
    },
    "cannabis": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "surveil": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/securite",
     "note": "Oui de façon ciblée (narcotrafic, émeutes)."
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxeco": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "philippot",
   "nom": "Florian Philippot",
   "parti": "Les Patriotes",
   "site": "https://les-patriotes.fr/",
   "resume": "Frexit (fin de la contribution nette à l'UE, environ 15 Md€ par an), droits de douane supplémentaires de 10 % visant notamment la Chine et le Mercosur. Retrait annoncé si Philippe de Villiers se présente.",
   "positions": {
    "licen": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Abrogation des dernières lois Travail (point 11).",
     "date": "2026-12-12"
    },
    "chomage": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Supprimer les réformes qui rabotent les indemnités chômage.",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Baisser l'âge de départ à la retraite si les Français le désirent.",
     "date": "2026-12-12"
    },
    "capi": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Pérenniser la retraite par répartition (point 11).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Allègement fiscal des PME, pénalisation des grands groupes (point 22).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Rétablissement de l'ISF, hausse d'impôt pour les plus riches (point 22).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Empêcher la privatisation des barrages, nationaliser les données sensibles.",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Mettre fin aux accords de libre-échange, protectionnisme intelligent.",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Rétablir les prix planchers pour les agriculteurs.",
     "date": "2026-12-12"
    },
    "ia": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Faire de la France une grande puissance de l'intelligence artificielle.",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Quitter le marché européen de l'électricité.",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Revenir à des flux extrêmement limités, fin de l'immigration de travail.",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Citoyenneté par filiation ou naturalisation au mérite (point 21).",
     "date": "2026-12-12"
    },
    "ame": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "AME supprimée, remplacée par la prise en charge des urgences vitales (point 25).",
     "date": "2026-12-12"
    },
    "refimm": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Places de prison, peines planchers, sanctions dès la première infraction.",
     "date": "2026-12-12"
    },
    "mineurs": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Responsabiliser les parents de mineurs récidivistes.",
     "date": "2026-12-12"
    },
    "finvie": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Refuser toute incitation à l'euthanasie des personnes handicapées.",
     "date": "2026-12-12"
    },
    "surveil": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Contre la surveillance de masse et le traçage des populations (point 2).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Frexit organisé par l'article 50 (charte, point 1).",
     "date": "2026-12-12"
    },
    "eurofed": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Refus de toute armée européenne, Frexit (points 1 et 29).",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Sortir de l'OTAN (point 29).",
     "date": "2026-12-12"
    },
    "ukraine": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/soldats-francais-en-ukraine-le-peuple-doit-sexprimer/",
     "note": "Arrêt de tout soutien militaire et financier à l'Ukraine.",
     "date": "2026-12-12"
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "3 % du PIB immédiatement, tendre vers 4 % (point 29).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "Investir massivement dans le nucléaire.",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "En finir avec les éoliennes terrestres et en mer.",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "RIC sur tout sujet inscrit dans la Constitution.",
     "date": "2026-12-12"
    },
    "propor": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Scrutin proportionnel généralisé (point 4).",
     "date": "2026-12-12"
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nbparl": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/notre-charte-des-patriotes/",
     "note": "Réduction du nombre d'élus rémunérés, suppression du Sénat (point 4).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "platret",
   "nom": "Gilles Platret",
   "parti": "Divers droite (ex-Les Républicains)",
   "resume": "Maire de Chalon-sur-Saône, ancien vice-président des Républicains, candidat déclaré le 8 octobre 2026. Ligne très ferme sur l'immigration, l'islamisme et la sécurité : rétablissement des frontières, titres de séjour beaucoup plus restrictifs, fin des 35 heures, dette publique ramenée sous 100 % du PIB. Pas de site ni de programme détaillé trouvés : positions relevées dans la presse.",
   "miseAJour": "2026-12-12",
   "positions": {
    "temps": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://entrevue.fr/presidentielle-2027/presidentielle-2027-gilles-platret-maire-de-chalon-sur-saone-annonce/",
     "note": "Abolir les 35 heures, retour à la semaine de 39 heures (presse : France 3, Entrevue, octobre 2026)",
     "date": "2026-10-08"
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://france3-regions.franceinfo.fr/bourgogne-franche-comte/saone-et-loire/chalon-sur-saone/gilles-platret-le-maire-de-chalon-sur-saone-se-declare-candidat-a-l-election-presidentielle-je-m-engage-resolument-vers-2027-3430416.html",
     "note": "Rétablissement des frontières et délivrance des titres de séjour beaucoup plus restrictive (presse, octobre 2026)",
     "date": "2026-10-08"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://entrevue.fr/presidentielle-2027/presidentielle-2027-gilles-platret-maire-de-chalon-sur-saone-annonce/",
     "note": "Ramener la dette publique sous 100 % du PIB (presse, octobre 2026)",
     "date": "2026-10-08"
    }
   }
  },
  {
   "id": "polony",
   "nom": "Natacha Polony",
   "parti": "Nous sommes la France",
   "site": "https://www.npolony.fr/",
   "resume": "Fonds souverain d'au moins 400 Md€ alimenté par l'épargne pour un million d'emplois industriels. Salaires nets +250 € par mois, priorité aux producteurs français dans la commande publique, encadrement et gel des loyers, taxe sur les gains de l'IA et de la robotisation. Recréation des écoles normales et certifications nationales anonymes. Asile externalisé sur le modèle danois.",
   "positions": {
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ia": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "Taxer les gains de l'IA et de la robotisation."
    },
    "loyers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "Encadrement et gel des loyers."
    },
    "taxener": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet",
     "note": "Taxe flottante sur les carburants."
    },
    "medecins": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet",
     "note": "Service territorial obligatoire de 3 ans."
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "Grand plan immigration inspiré du Danemark, délit de séjour irrégulier."
    },
    "regul": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/outre-mer",
     "note": "Fin des régularisations massives."
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "Après 5 ans de résidence et 2 SMIC bruts."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "Peines planchers de prison ferme dès la première condamnation."
    },
    "frexit": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet",
     "note": "Pas question de sortir de l'euro."
    },
    "eurofed": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures",
     "note": "RIC sur le modèle suisse (mesure 9)."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "retailleau",
   "nom": "Bruno Retailleau",
   "parti": "Les Républicains",
   "site": "https://www.avecretailleau.fr/",
   "resume": "Référendum sur l'immigration après révision constitutionnelle, suppression du droit du sol, réforme de l'AME, regroupement familial durci. Près de 200 Md€ d'économies en cinq ans, suppression des impôts de production, baisse des droits de succession. Retraite : part de capitalisation, pas de retour en arrière sur l'âge (les sources divergent sur 63, 64 ou 65 ans). Nucléaire prolongé jusqu'à 80 ans, fin des subventions aux renouvelables. Contre la proportionnelle et la taxe Zucman.",
   "positions": {
    "smic": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/theme/travail",
     "note": "Réduire les durées et plafonner les allocations chômage."
    },
    "rsa": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/theme/travail",
     "note": "Plafonner les aides sociales à 70 % du SMIC."
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "depense": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "fonct": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "nation": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "protec": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ia": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/theme/l-ia",
     "note": "Financer les entreprises d'IA, data centers souverains."
    },
    "loyers": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/theme/logement",
     "note": "Supprimer l'encadrement des loyers."
    },
    "marchelec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/faq",
     "note": "Prix de l'électricité à négocier avec l'UE."
    },
    "medecins": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/faq",
     "note": "Régulation de l'installation là où l'offre est suffisante."
    },
    "uniforme": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/faq",
     "note": "Uniforme généralisé au collège."
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ame": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "regul": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/mesure/rendre-a-la-france-la-maitrise-de-son-immigration",
     "note": "Durcissement du regroupement familial."
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/participer",
     "note": "Peines plancher."
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/participer",
     "note": "Réforme de l'excuse de minorité."
    },
    "cannabis": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "defense": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "taxeco": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "zfe": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "riner",
   "nom": "Teddy Riner",
   "parti": "La France qu'on veut",
   "site": "https://www.teddyriner.com/",
   "resume": "Judoka, candidature annoncée le 9 novembre 2026. Programme pas encore publié à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-12"
  },
  {
   "id": "roussel",
   "nom": "Fabien Roussel",
   "parti": "Parti communiste français",
   "site": "https://www.fabienroussel2027.fr/",
   "resume": "SMIC à 2 200 € brut, salaires et retraites indexés sur l'inflation, retour de la retraite à 60 ans, ISF renforcé. Relance du nucléaire public (EPR2 et petits réacteurs). Programme 2027 encore en construction.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions",
     "note": "Indexation des salaires et des retraites."
    },
    "temps": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme présidentiel 2022 : semaine de 32 heures sans diminution de salaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : abroger les réformes de l'assurance chômage (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "rsa": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : hausse des minima sociaux, RSA ouvert aux moins de 25 ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : nationaliser TotalEnergies, Engie et les grandes banques (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : remettre en cause les accords de libre-échange (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "loyers": {
     "valeur": 1,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : plan national de baisse des loyers (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/29YrHrICZrr1AB76d5s0Bj/plafonnement-a-1-60-eur-du-litre-de-carburant",
     "note": "Plafond 1,60 €/l, TVA 5,5 % gaz/élec."
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions",
     "note": "Sortir du marché jugé spéculatif."
    },
    "medecins": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions",
     "note": "Abrogation de Parcoursup et MonMaster."
    },
    "sol": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regroup": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -1,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : rendre l'institution carcérale plus humaine (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "mineurs": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "cannabis": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "defense": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf",
     "note": "Programme 2022 : transférer 3,5 Md€ du budget de la défense vers l'école (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxeco": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "tondelier",
   "nom": "Marine Tondelier",
   "parti": "Les Écologistes",
   "site": "https://marinetondelier.fr/",
   "resume": "« Pour une prospérité écologique » : neutralité carbone en 2040, sortie progressive du nucléaire, renouvelables et sobriété. ISF climatique, taxe Zucman, TVA verte, avion plus taxé au profit du train. Retour de la retraite à 62 ans. « République écologique et citoyenne ». Dépénalisation de l'usage des drogues avec vente réglementée. Candidature soumise au référendum interne des adhérents du 10 au 13 décembre 2026. Statut au 12 décembre 2026 : un accord de coalition avec La France insoumise est soumis au vote des militants des Écologistes (résultat attendu le 13 décembre), ce qui pourrait entraîner son retrait.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "SMIC à 2 000 € brut par mois dès 2027 (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "indexsal": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Nouvelle étape de diminution du temps de travail (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "chomage": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Garantie d'autonomie respectant les droits des allocataires, à la place du RSA (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Retour immédiat à 62 ans, viser 60 ans (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "capi": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "depense": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "9 000 magistrats et 17 000 greffiers et attachés, point d'indice indexé (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Rétablir la fiscalité sur la grande fortune (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Fiscalité de l'héritage simplifiée et rendue progressive (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prixagri": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ia": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "loyers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Généralisation et pérennisation de l'encadrement des loyers (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "marchelec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Découpler le prix de l'électricité de celui des énergies fossiles (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "uniforme": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Remplacer Parcoursup et MonMaster par une plateforme d'orientation sans sélection sur dossier (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "immig": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Voies légales et sûres d'immigration (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "sol": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Droit du sol garanti quelle que soit la situation des parents (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ame": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Accès à l'AME et à la PUMa garanti (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Arrêter la « fabrique juridique des sans-papiers » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "refimm": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Numerus clausus carcéral, priorité à la réinsertion (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "mineurs": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Primauté de l'éducatif sur le répressif pour les mineurs (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "cannabis": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Légaliser et encadrer production, vente et consommation de cannabis (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "finvie": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Droit à mourir dans la dignité (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "surveil": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Encadrer la vidéosurveillance, renforcer la présence humaine (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Soutien politique et économique à l'Ukraine (fin des importations russes) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "defense": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "enr": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Autonomie énergétique fondée sur les renouvelables (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Principe pollueur-payeur appliqué systématiquement (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Sortie progressive des pesticides de synthèse d'ici 2050 (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "zfe": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Améliorer la qualité de l'air en modifiant les conditions des ZFE (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "vierep": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lesecologistes.fr/pages/6ImK65GKUnvibm33WGkjkj/projet-2027",
     "note": "Proportionnelle intégrale aux législatives (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "villepin",
   "nom": "Dominique de Villepin",
   "parti": "La France humaniste",
   "site": "https://villepin.fr/",
   "resume": "« Réussir à nouveau » (258 propositions) : retraite à points sans âge légal à trois étages, dont une capitalisation publique, avec référendum en 2028. « Big bang » fiscal (neuf impôts au lieu de plus de 400), retour de l'ISF mais pas de taxe Zucman, successions en ligne directe exonérées jusqu'à 1 M€. Réduction de l'immigration légale. Pilier européen dans l'OTAN, défense à 3,5 % du PIB, « Buy European Act », soutien à l'Ukraine. Poursuite des EPR2. Autoroutes rendues à l'État, référendums réguliers.",
   "positions": {
    "chomage": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Sécurité sociale professionnelle avec revenu de transition (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 0,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Retraite à trois étages obligatoires, dont un étage d'épargne (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Loi organique de réduction des déficits, sous 3 % en 2031 (mesures 1 et 2) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "fonct": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Stabiliser strictement le nombre de fonctionnaires, réindexer le point d'indice (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Supprimer les impôts de production (mesure 65) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Rétablir l'ISF sur un barème proche de 2016, dans un impôt unique sur le patrimoine (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Successions en ligne directe exonérées jusqu'à 1 M€, « solidarité pour les gros » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Nationaliser les autoroutes à la fin des concessions (mesure 59) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "immig": {
     "valeur": 1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "refimm": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Politique migratoire fixée par un livre blanc, une convention citoyenne et le Parlement (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prisons": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Plus de peine sans exécution, incarcérations courtes systématisées (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Pacte de souveraineté et conseil de sécurité européen entre États volontaires (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": -1,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Pérenniser le soutien financier et de défense à l'Ukraine (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Prochaine programmation militaire visant 3,5 % du PIB (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« nucléaire et renouvelable contre les énergies fossiles » (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« nucléaire et renouvelable », électrification des usages (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Fixer un prix du carbone et encadrer fiscalement le prix des produits fossiles (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Référendum citoyen sur pétition dans le champ de l'article 11 (mesure 26) (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "voteblanc": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Vote blanc reconnu et comptabilisé, nouvelle élection s'il atteint 50 % (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "zemmour",
   "nom": "Éric Zemmour",
   "parti": "Reconquête",
   "site": "https://www.ericzemmour.fr/",
   "resume": "Objectif de deux millions d'immigrés en moins sur le quinquennat et référendum sur la politique migratoire, renvoi des délinquants étrangers. Retraite : départ porté à 64 puis 65 ans avec une part de capitalisation (chiffres incertains). Rejet de la taxe Zucman et baisse générale des impôts. Programme 2027 détaillé pas encore publié : plusieurs positions viennent de 2022.",
   "positions": {
    "smic": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "rsa": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "depense": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "fonct": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "succ": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nation": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "protec": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 de Reconquête : moratoire sur les accords de libre-échange, droits de douane relevés (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "loyers": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "taxener": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : réduire les taxes sur l'énergie (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "marchelec": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : supprimer les règles de concurrence du marché européen de l'électricité (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "uniforme": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "immig": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "sol": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : supprimer l'AME, aide médicale d'urgence seulement (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "prefnat": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : préférence nationale et communautaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "regul": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regroup": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : supprimer la directive sur le regroupement familial (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/",
     "note": "Peines plancher, 100 000 places de prison."
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/",
     "note": "Fin de l'excuse de minorité."
    },
    "cannabis": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "finvie": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "surveil": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "eurofed": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "otan": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "defense": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nucle": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : plan de relance du nucléaire (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : supprimer les financements de l'éolien (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "pesti": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme des européennes 2024 : stopper les interdictions de produits phytosanitaires sans alternative, supprimer Ecophyto (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "zfe": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "vierep": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "propor": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "nbparl": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    }
   },
   "miseAJour": "2026-12-12"
  }
 ]
};
