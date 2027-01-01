/*
 * FICHIER GÉNÉRÉ par scripts/construire.js à partir du dossier donnees/ : ne pas le modifier à la main.
 * Pour mettre à jour une position, une question ou un candidat, voir donnees/LISEZMOI.md.
 */
window.AVOTE_DATA = {
 "miseAJour": "1er janvier 2027",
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
   "sens": -1,
   "contexte": "Au 1er janvier 2026, le SMIC brut est de 12,02 € de l'heure, soit environ 1 823 € brut par mois à temps plein (autour de 1 440 € net). Il est revalorisé automatiquement chaque année en fonction de l'inflation et d'une partie de la hausse des salaires ouvriers ; le gouvernement peut décider d'un « coup de pouce » supplémentaire. Environ un salarié sur six est payé au SMIC.",
   "arguments": {
    "a": "Une hausse rapide augmente le coût du travail peu qualifié, ce qui pourrait freiner les embauches, peser sur les petites entreprises et tasser l'écart avec les salaires juste au-dessus.",
    "b": "Le SMIC ne suffit plus à vivre correctement avec la hausse des prix du logement, de l'énergie et de l'alimentation ; une hausse soutiendrait aussi la consommation."
   }
  },
  {
   "id": "indexsal",
   "theme": "travail",
   "titre": "Évolution des salaires",
   "a": "Les salaires devraient être fixés par la négociation dans les entreprises et les branches, sans indexation automatique.",
   "b": "Les salaires devraient être automatiquement indexés sur la hausse des prix.",
   "axe": "eco",
   "sens": -1,
   "contexte": "Seuls le SMIC et la plupart des prestations sociales sont indexés automatiquement sur les prix. Les autres salaires sont fixés par la négociation dans les entreprises et les branches : l'indexation générale a été abandonnée en 1983 pour casser la spirale prix-salaires.",
   "arguments": {
    "a": "L'indexation automatique peut entretenir l'inflation (les prix montent parce que les salaires montent) et retire de la souplesse aux entreprises selon leur situation.",
    "b": "Sans indexation, les salariés perdent du pouvoir d'achat à chaque poussée d'inflation, comme en 2022-2023, en attendant que les négociations rattrapent les prix."
   }
  },
  {
   "id": "temps",
   "theme": "travail",
   "titre": "Durée du travail",
   "a": "La durée du travail devrait rester la même ou augmenter, pour produire davantage.",
   "b": "La durée du travail devrait baisser sans perte de salaire, pour mieux partager l'emploi.",
   "axe": "eco",
   "sens": -1,
   "contexte": "La durée légale du travail est de 35 heures par semaine depuis 2000 ; au-delà, les heures sont des heures supplémentaires, majorées. La durée effective des salariés à temps plein est en moyenne plus élevée, autour de 37 heures. Certaines entreprises expérimentent la semaine de quatre jours, à durée égale ou réduite.",
   "arguments": {
    "a": "Travailler davantage augmenterait la production, les recettes publiques et les revenus, à un moment où le pays doit financer sa dette, sa défense et le vieillissement.",
    "b": "Réduire le temps de travail sans baisse de salaire répartirait mieux l'emploi, améliorerait la santé et la vie personnelle, et accompagnerait les gains de productivité."
   }
  },
  {
   "id": "licen",
   "theme": "travail",
   "titre": "Licenciements",
   "a": "Les entreprises devraient pouvoir licencier dans le cadre du droit actuel, pour s'adapter.",
   "b": "Les licenciements devraient être interdits dans les entreprises qui font des bénéfices, pour protéger l'emploi.",
   "axe": "eco",
   "sens": -1,
   "contexte": "Une entreprise peut licencier pour motif économique en cas de difficultés, de mutations technologiques ou pour sauvegarder sa compétitivité, même si elle fait des bénéfices. Au-delà de dix licenciements, un plan de sauvegarde de l'emploi est obligatoire, contrôlé par l'administration.",
   "arguments": {
    "a": "La possibilité d'ajuster ses effectifs permet aux entreprises de s'adapter et les rend moins hésitantes à embaucher ; une interdiction pourrait faire fuir les investisseurs.",
    "b": "Licencier quand on verse des dividendes revient à faire payer aux salariés et à la collectivité le maintien des profits ; l'interdiction protégerait l'emploi industriel."
   }
  },
  {
   "id": "chomage",
   "theme": "travail",
   "titre": "Assurance chômage",
   "a": "L'assurance chômage devrait être plus protectrice : durées et montants d'indemnisation rétablis ou améliorés.",
   "b": "Les règles de l'assurance chômage devraient être durcies (durées plus courtes, allocations plafonnées), pour inciter à reprendre un emploi.",
   "axe": "eco",
   "sens": 1,
   "contexte": "L'assurance chômage est financée surtout par les cotisations patronales et par l'impôt (CSG). Les réformes de 2019, 2023 et 2025 ont durci l'accès et réduit la durée d'indemnisation : depuis 2023, elle baisse de 25 % quand le chômage est bas (18 mois au maximum pour les moins de 55 ans).",
   "arguments": {
    "a": "Une indemnisation plus longue et plus élevée protège les personnes qui perdent leur emploi et leur laisse le temps de retrouver un poste qui leur correspond.",
    "b": "Des règles plus strictes encourageraient le retour à l'emploi alors que des secteurs peinent à recruter, et réduiraient les dépenses du régime."
   }
  },
  {
   "id": "rsa",
   "theme": "travail",
   "titre": "Minima sociaux",
   "aide": "Le RSA est le principal minimum social pour les personnes sans revenu.",
   "a": "Les minima sociaux devraient être revalorisés et versés sans contrepartie d'activité.",
   "b": "Les minima sociaux devraient être conditionnés à une activité et plafonnés, pour que le travail rapporte toujours davantage.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Le revenu de solidarité active (RSA) est d'environ 650 € par mois pour une personne seule sans ressources (2025). Depuis janvier 2025, ses bénéficiaires sont inscrits à France Travail et doivent en principe accomplir 15 heures d'activité par semaine (formation, stage, démarches), avec des exceptions.",
   "arguments": {
    "a": "Les minima sociaux sont un filet de sécurité : les conditionner ou les plafonner risque de pousser vers la grande pauvreté des personnes déjà éloignées de l'emploi.",
    "b": "Une contrepartie d'activité aide au retour vers l'emploi et garantit que le travail rapporte toujours plus que les aides."
   }
  },
  {
   "id": "r62",
   "theme": "travail",
   "titre": "Âge de départ à la retraite",
   "aide": "La réforme de 2023 le porte progressivement de 62 à 64 ans ; sa mise en œuvre est suspendue jusqu'en 2028.",
   "a": "L'âge de départ devrait rester à 64 ans ou être reculé, pour équilibrer le système.",
   "b": "L'âge de départ devrait revenir à 62 ans ou moins, pour partir plus tôt.",
   "axe": "eco",
   "sens": -1,
   "contexte": "La réforme de 2023 porte progressivement l'âge légal de 62 à 64 ans. Sa mise en œuvre a été suspendue fin 2025 jusqu'au 1er janvier 2028 par la loi de financement de la Sécurité sociale pour 2026. Le système de retraite reste en déficit selon le Conseil d'orientation des retraites, avec de moins en moins d'actifs pour un retraité.",
   "arguments": {
    "a": "Avec l'allongement de l'espérance de vie et le vieillissement, travailler plus longtemps est le moyen le plus direct d'équilibrer le système sans baisser les pensions ni augmenter les cotisations.",
    "b": "Reculer l'âge pénalise surtout ceux qui ont commencé tôt et ont des métiers pénibles ; le financement peut venir d'autres ressources, comme des cotisations plus élevées ou une taxation du capital."
   }
  },
  {
   "id": "capi",
   "theme": "travail",
   "titre": "Financement des retraites",
   "a": "Les retraites devraient rester financées par les cotisations des actifs (répartition).",
   "b": "Une part de chaque retraite devrait être obligatoirement épargnée et placée (capitalisation).",
   "axe": "eco",
   "sens": 1,
   "contexte": "En France, les retraites sont presque entièrement financées par répartition : les cotisations des actifs paient les pensions des retraités. L'épargne retraite individuelle (plan d'épargne retraite) existe, mais elle est facultative. D'autres pays, comme la Suède ou les Pays-Bas, imposent une part de capitalisation.",
   "arguments": {
    "a": "La répartition repose sur la solidarité entre générations et ne dépend pas des marchés financiers, dont les krachs peuvent amputer l'épargne des futurs retraités.",
    "b": "Une part de capitalisation diversifie le financement face au vieillissement, profite du rendement des placements et peut financer les entreprises françaises."
   }
  },
  {
   "id": "depense",
   "theme": "economie",
   "titre": "Dépenses publiques",
   "a": "L'État devrait maintenir ou augmenter ses dépenses, pour financer les services publics.",
   "b": "L'État devrait réduire fortement ses dépenses, pour diminuer la dette.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Les dépenses publiques représentent environ 57 % de la richesse nationale (PIB), l'un des niveaux les plus élevés d'Europe. La dette publique dépasse 115 % du PIB fin 2025 et le déficit tourne autour de 5 % du PIB ; les règles européennes visent 3 %.",
   "arguments": {
    "a": "Couper fortement dans les dépenses dégraderait des services publics déjà sous tension (hôpital, école, justice) et pourrait freiner l'activité ; d'autres leviers existent, comme la hausse de certains impôts.",
    "b": "Le coût de la dette augmente avec les taux d'intérêt et limite les marges de manœuvre ; réduire les dépenses éviterait de reporter la charge sur les générations futures."
   }
  },
  {
   "id": "fonct",
   "theme": "economie",
   "titre": "Agents publics",
   "a": "Le nombre d'agents publics devrait être maintenu ou augmenté, pour renforcer les services.",
   "b": "Le nombre d'agents publics devrait diminuer, pour alléger les dépenses.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Les trois fonctions publiques (État, collectivités locales, hôpitaux) emploient environ 5,7 millions d'agents, soit un emploi sur cinq. Les effectifs augmentent légèrement depuis plusieurs années, surtout dans les collectivités et la santé.",
   "arguments": {
    "a": "Hôpitaux, écoles, police ou justice manquent de personnel ; réduire les effectifs dégraderait la qualité du service rendu, notamment hors des grandes villes.",
    "b": "Moins d'agents, grâce à la simplification et au numérique, allégerait la dépense publique et la bureaucratie, sans forcément nuire au service."
   }
  },
  {
   "id": "impent",
   "theme": "economie",
   "titre": "Impôts des entreprises",
   "a": "Les impôts et cotisations des entreprises devraient être maintenus, pour financer l'action publique.",
   "b": "Les impôts et cotisations des entreprises devraient baisser fortement, pour soutenir l'activité.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Le taux de l'impôt sur les sociétés est de 25 % depuis 2022. Les entreprises paient aussi des « impôts de production » (CVAE, cotisation foncière…), en partie réduits depuis 2021, et des cotisations sociales, allégées sur les bas salaires. Elles reçoivent par ailleurs de nombreuses aides publiques.",
   "arguments": {
    "a": "Ces recettes financent les services publics dont les entreprises profitent ; les baisser creuserait le déficit, alors que les aides aux entreprises sont déjà importantes.",
    "b": "La France taxe plus la production que ses voisins ; baisser ces prélèvements renforcerait la compétitivité, l'investissement et la réindustrialisation."
   }
  },
  {
   "id": "isf",
   "theme": "economie",
   "titre": "Imposition du patrimoine",
   "a": "La fiscalité du patrimoine devrait être maintenue ou allégée, pour encourager l'investissement.",
   "b": "Les patrimoines les plus élevés devraient être davantage imposés, pour réduire les inégalités.",
   "axe": "eco",
   "sens": -1,
   "contexte": "L'impôt de solidarité sur la fortune (ISF) a été remplacé en 2018 par l'impôt sur la fortune immobilière (IFI), qui ne porte que sur l'immobilier au-delà de 1,3 million d'euros. Une taxe minimale de 2 % sur les patrimoines de plus de 100 millions d'euros (« taxe Zucman ») a été débattue au Parlement en 2025 sans être adoptée.",
   "arguments": {
    "a": "Taxer davantage le patrimoine pousse des contribuables et des capitaux à partir, et pénalise l'investissement dans les entreprises.",
    "b": "Les plus grandes fortunes paient proportionnellement peu d'impôt ; les taxer davantage réduirait les inégalités et rapporterait des recettes."
   }
  },
  {
   "id": "succ",
   "theme": "economie",
   "titre": "Héritage",
   "a": "Les droits de succession devraient être maintenus, voire augmentés sur les plus gros héritages.",
   "b": "Les droits de succession devraient être allégés, notamment entre parents et enfants.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Chaque enfant peut recevoir 100 000 € de chacun de ses parents sans payer de droits, tous les 15 ans ; au-delà, le taux augmente par tranches jusqu'à 45 %. Des dispositifs (assurance-vie, pacte Dutreil pour les entreprises familiales) réduisent fortement l'imposition de certains héritages, souvent les plus importants.",
   "arguments": {
    "a": "L'héritage creuse les inégalités entre ceux qui reçoivent beaucoup et les autres ; mieux imposer les gros héritages financerait l'égalité des chances.",
    "b": "Transmettre à ses enfants le fruit d'une vie de travail, déjà imposé, est légitime ; des droits plus faibles aideraient les familles et la transmission des entreprises."
   }
  },
  {
   "id": "capital",
   "theme": "economie",
   "titre": "Imposition des revenus du capital",
   "aide": "Les revenus du capital sont les dividendes, intérêts et plus-values tirés d'un placement.",
   "a": "Les revenus du capital devraient rester imposés à un taux forfaitaire unique, voire allégé, pour encourager l'investissement.",
   "b": "Les revenus du capital devraient être imposés comme les salaires, au barème progressif, en supprimant le taux forfaitaire.",
   "axe": "eco",
   "sens": -1,
   "contexte": "Depuis 2018, les dividendes, intérêts et plus-values sont soumis par défaut à un prélèvement forfaitaire unique (PFU, ou « flat tax ») d'environ 30 %, qui regroupe l'impôt sur le revenu et les prélèvements sociaux ; le contribuable peut opter pour le barème progressif s'il y gagne. Les salaires, eux, sont imposés au barème progressif. Le PFU a remplacé une imposition au barème, et ses effets sur l'investissement et sur la distribution de dividendes font l'objet d'évaluations divergentes.",
   "arguments": {
    "a": "Un taux unique et prévisible rend la France plus attractive pour les capitaux et encourage l'investissement dans les entreprises ; ces revenus ont souvent déjà été taxés via l'impôt sur les sociétés.",
    "b": "Il est injuste qu'un euro de dividende soit souvent moins imposé qu'un euro de salaire pour les hauts revenus ; le barème progressif rétablirait l'égalité devant l'impôt et des recettes."
   }
  },
  {
   "id": "nation",
   "theme": "industrie",
   "titre": "Secteurs stratégiques",
   "a": "Des secteurs comme l'énergie, les autoroutes ou les banques peuvent être gérés par le privé, sous contrôle de l'État.",
   "b": "L'État devrait reprendre le contrôle direct de secteurs comme l'énergie, les autoroutes ou les banques.",
   "axe": "eco",
   "sens": -1,
   "contexte": "L'État détient 100 % d'EDF depuis 2023 et des participations dans d'autres entreprises (Engie, SNCF, La Poste…). Les autoroutes sont gérées par des sociétés privées dans le cadre de concessions qui arrivent à échéance entre 2031 et 2036. Les grandes banques sont privées.",
   "arguments": {
    "a": "Le privé, encadré par des contrats et des régulateurs, peut gérer efficacement ces activités sans mobiliser l'argent public nécessaire à un rachat.",
    "b": "Pour des biens essentiels, le contrôle public permet de fixer les prix et les investissements selon l'intérêt général plutôt que selon la rentabilité."
   }
  },
  {
   "id": "protec",
   "theme": "industrie",
   "titre": "Commerce international",
   "a": "La France devrait continuer à commercer librement et à signer des accords de libre-échange.",
   "b": "La France devrait protéger davantage sa production : droits de douane, refus de nouveaux accords.",
   "contexte": "La politique commerciale relève de l'Union européenne, qui négocie les accords et fixe les droits de douane pour tous ses membres. Plusieurs accords sont contestés en France, notamment l'accord UE-Mercosur, critiqué par une grande partie des agriculteurs et des responsables politiques.",
   "arguments": {
    "a": "Le commerce ouvert donne accès à des marchés pour les exportateurs français et fait baisser les prix pour les consommateurs ; les droits de douane entraînent souvent des représailles.",
    "b": "Des importations produites avec moins de normes sociales et environnementales concurrencent déloyalement les producteurs français ; les protéger préserve l'emploi et la souveraineté."
   }
  },
  {
   "id": "prixagri",
   "theme": "industrie",
   "titre": "Revenus agricoles",
   "a": "Les prix agricoles devraient rester fixés par le marché et la négociation entre producteurs et distributeurs.",
   "b": "L'État devrait garantir aux agriculteurs des prix planchers couvrant leurs coûts de production.",
   "axe": "eco",
   "sens": -1,
   "contexte": "Les lois EGalim (2018, 2021, 2023) imposent de tenir compte des coûts de production dans les contrats entre agriculteurs, industriels et distributeurs, sans garantir un prix minimum. Une partie importante des agriculteurs a un revenu faible, ce qui a nourri les mobilisations de 2024 et 2025.",
   "arguments": {
    "a": "Des prix fixés par l'État risquent de rigidifier les marchés, de pénaliser la compétitivité à l'export et d'augmenter les prix pour les consommateurs.",
    "b": "Sans prix plancher, les agriculteurs restent en position de faiblesse face à la grande distribution et vendent parfois en dessous de leurs coûts."
   }
  },
  {
   "id": "ia",
   "theme": "industrie",
   "titre": "Intelligence artificielle",
   "a": "Le développement de l'intelligence artificielle et des centres de données devrait être fortement encouragé, pour ne pas prendre de retard.",
   "b": "Le développement de l'intelligence artificielle et des centres de données devrait être davantage encadré ou taxé, pour ses effets sur l'emploi, l'énergie et l'eau.",
   "contexte": "L'Union européenne encadre l'intelligence artificielle par un règlement adopté en 2024 (AI Act), appliqué progressivement. La France a annoncé en 2025 des investissements privés de plus de 100 milliards d'euros, notamment dans des centres de données, gros consommateurs d'électricité et parfois d'eau.",
   "arguments": {
    "a": "L'IA est une révolution économique et militaire ; freiner son développement ferait dépendre la France des États-Unis et de la Chine, alors que son électricité bas carbone est un atout.",
    "b": "L'IA peut supprimer des emplois et ses centres de données consomment beaucoup d'énergie et d'eau ; un encadrement ou une taxe permettrait d'en maîtriser les effets."
   }
  },
  {
   "id": "loyers",
   "theme": "vie",
   "titre": "Loyers",
   "aide": "Aujourd'hui, l'encadrement des loyers existe dans certaines villes volontaires.",
   "a": "Le contrôle des loyers devrait être supprimé, ou laissé au choix des villes, pour encourager l'offre de logements.",
   "b": "Les loyers devraient être encadrés, voire gelés, sur tout le territoire.",
   "axe": "eco",
   "sens": -1,
   "contexte": "L'encadrement des loyers fixe un loyer maximal selon le quartier et le type de logement. Il s'applique à titre expérimental dans des villes volontaires (Paris, Lille, Lyon, Bordeaux, Montpellier, plusieurs communes d'Île-de-France…). Dans les « zones tendues », la hausse des loyers à la relocation est aussi limitée.",
   "arguments": {
    "a": "Plafonner les loyers décourage les propriétaires de louer et d'investir, ce qui réduit l'offre de logements et peut aggraver la pénurie.",
    "b": "Les loyers pèsent de plus en plus lourd dans le budget des ménages ; l'encadrement protège les locataires là où le marché est le plus tendu."
   }
  },
  {
   "id": "sru",
   "theme": "vie",
   "titre": "Logements sociaux (loi SRU)",
   "aide": "Aujourd'hui, la plupart des communes urbaines doivent compter 20 à 25 % de logements sociaux, sous peine de pénalités.",
   "a": "Chaque commune devrait continuer à compter un minimum de logements sociaux, voire davantage, avec des sanctions pour celles qui ne le respectent pas.",
   "b": "L'obligation de logements sociaux par commune devrait être assouplie ou supprimée, et laissée à l'appréciation des maires.",
   "axe": "eco",
   "sens": 1,
   "contexte": "Depuis la loi Solidarité et renouvellement urbain (SRU) de 2000, les communes de plus de 3 500 habitants (1 500 en Île-de-France) situées dans une agglomération importante doivent atteindre 20 ou 25 % de logements sociaux parmi leurs résidences principales. Celles qui sont en retard paient un prélèvement annuel et peuvent être déclarées « carencées » : le préfet peut alors autoriser lui-même des constructions à la place du maire. Environ 2 000 communes sont soumises au dispositif, dont près de la moitié n'atteignent pas leur objectif.",
   "arguments": {
    "a": "Le quota répartit les logements sociaux sur tout le territoire, favorise la mixité et évite que quelques communes concentrent les ménages modestes.",
    "b": "Un quota uniforme ignore le manque de terrains et les besoins locaux ; les maires sont mieux placés pour décider de ce qui se construit chez eux."
   }
  },
  {
   "id": "taxener",
   "theme": "vie",
   "titre": "Taxes sur l'énergie",
   "a": "Les taxes sur l'électricité, le gaz et les carburants devraient être maintenues, pour financer le budget et la transition.",
   "b": "Les taxes sur l'électricité, le gaz et les carburants devraient baisser nettement, pour le pouvoir d'achat.",
   "contexte": "Les taxes représentent environ la moitié du prix d'un litre de carburant. Sur l'électricité, l'accise (taxe principale) a été abaissée pendant la crise énergétique, puis relevée en 2025. Ces taxes rapportent plusieurs dizaines de milliards d'euros par an à l'État.",
   "arguments": {
    "a": "Ces recettes sont nécessaires au budget et à la transition ; les baisser profiterait aussi aux plus gros consommateurs et encouragerait la consommation d'énergies fossiles.",
    "b": "L'énergie est une dépense contrainte, surtout pour les ménages modestes et ruraux ; baisser les taxes soulagerait directement leur pouvoir d'achat."
   }
  },
  {
   "id": "marchelec",
   "theme": "vie",
   "titre": "Prix de l'électricité",
   "aide": "Le prix de l'électricité dépend en partie d'un marché commun aux pays européens.",
   "a": "La France devrait rester dans le marché européen de l'électricité, en le réformant avec ses partenaires si besoin.",
   "b": "La France devrait fixer elle-même ses prix de l'électricité, selon ses propres coûts de production, quitte à sortir du marché européen.",
   "contexte": "La France fait partie du marché européen de l'électricité, où le prix de gros dépend souvent de la dernière centrale appelée, parfois au gaz. Le mécanisme qui permettait aux fournisseurs d'acheter une partie du nucléaire d'EDF à prix fixe (ARENH) a pris fin le 31 décembre 2025 ; un nouveau mécanisme de partage des revenus du nucléaire l'a remplacé.",
   "arguments": {
    "a": "Le marché européen permet d'importer et d'exporter de l'électricité selon les besoins, ce qui sécurise l'approvisionnement ; il peut être réformé de l'intérieur.",
    "b": "La France produit une électricité nucléaire peu chère ; fixer ses prix selon ses coûts protégerait les ménages et l'industrie des flambées liées au gaz."
   }
  },
  {
   "id": "medecins",
   "theme": "services",
   "titre": "Accès aux médecins",
   "a": "Les médecins devraient rester libres de s'installer où ils le souhaitent, avec des incitations dans les zones qui en manquent.",
   "b": "L'installation des médecins devrait être régulée, ou des années d'exercice imposées dans les zones qui en manquent.",
   "contexte": "Les médecins libéraux sont libres de s'installer où ils veulent. Des aides financières incitent à s'installer dans les zones qui en manquent. En 2025, l'Assemblée nationale a adopté une proposition de loi visant à réguler l'installation dans les zones bien dotées ; la question reste discutée avec le Sénat.",
   "arguments": {
    "a": "La contrainte risque de décourager les vocations et l'installation en libéral ; mieux vaut améliorer les conditions de travail et les incitations.",
    "b": "Les incitations n'ont pas suffi à résorber les déserts médicaux ; réguler l'installation garantirait un accès aux soins plus égal sur le territoire."
   }
  },
  {
   "id": "uniforme",
   "theme": "services",
   "titre": "Tenue à l'école",
   "a": "La tenue des élèves devrait rester libre, dans le respect du règlement intérieur.",
   "b": "Une tenue commune (uniforme) devrait être généralisée à l'école.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Aucune tenue commune n'est obligatoire dans les écoles publiques. Une expérimentation de « tenue unique » a été lancée dans une centaine d'établissements volontaires à partir de la rentrée 2024 ; ses résultats sont en cours d'évaluation.",
   "arguments": {
    "a": "La liberté de tenue relève des familles et des élèves ; l'uniforme a un coût et son effet sur le climat scolaire et les résultats n'est pas démontré.",
    "b": "Une tenue commune atténue les différences sociales visibles, limite la pression des marques et renforce le sentiment d'appartenance."
   }
  },
  {
   "id": "parcoursup",
   "theme": "services",
   "titre": "Accès à l'enseignement supérieur",
   "aide": "Parcoursup est la plateforme nationale d'admission dans l'enseignement supérieur.",
   "a": "La sélection à l'entrée de l'enseignement supérieur (Parcoursup) devrait être conservée, quitte à l'améliorer.",
   "b": "Parcoursup devrait être supprimé, avec davantage de places pour que chaque bachelier accède à la filière de son choix.",
   "contexte": "Parcoursup est la plateforme nationale d'admission dans l'enseignement supérieur depuis 2018. Les formations classent les candidats selon leurs dossiers ; certaines filières, faute de places, refusent beaucoup de demandes. La plateforme est critiquée pour son opacité et le stress qu'elle génère.",
   "arguments": {
    "a": "Un classement des candidats est nécessaire tant que les places sont limitées ; la plateforme peut être améliorée sans revenir au tirage au sort ou à l'engorgement.",
    "b": "La sélection crée de l'angoisse et des injustices ; avec davantage de places, chaque bachelier pourrait suivre la filière de son choix."
   }
  },
  {
   "id": "college",
   "theme": "services",
   "titre": "Organisation du collège",
   "a": "Tous les élèves devraient suivre le même parcours au collège (collège unique), avec un soutien renforcé pour ceux qui ont des difficultés.",
   "b": "Les élèves devraient être répartis selon leur niveau au collège, voire orientés vers des parcours différents (fin du collège unique).",
   "axe": "soc",
   "sens": 1,
   "contexte": "Depuis la réforme Haby de 1975, tous les élèves suivent les mêmes enseignements de la 6e à la 3e : c'est le « collège unique ». En 2024, des groupes de niveau (appelés ensuite « groupes de besoins ») ont été introduits en français et en mathématiques en 6e et 5e ; leur mise en œuvre est restée partielle et contestée. Les évaluations internationales placent la France parmi les pays où l'origine sociale pèse le plus sur les résultats scolaires.",
   "arguments": {
    "a": "Un tronc commun pour tous retarde le tri social et laisse à chaque élève le temps de progresser ; séparer tôt les élèves enferme les plus fragiles dans des filières de relégation.",
    "b": "Des classes trop hétérogènes empêchent les élèves en difficulté comme les plus avancés de progresser ; regrouper par niveau ou diversifier les parcours permet d'adapter l'enseignement."
   }
  },
  {
   "id": "immig",
   "theme": "immigration",
   "titre": "Niveau d'immigration",
   "a": "L'immigration légale devrait rester à son niveau actuel, ou être facilitée là où l'économie en a besoin.",
   "b": "L'immigration légale devrait être fortement réduite.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Environ 330 000 premiers titres de séjour ont été délivrés en 2023 et 2024, principalement pour les études, la famille et le travail. Les immigrés représentent environ 10 % de la population (INSEE). La politique migratoire dépend aussi en partie de règles européennes et internationales (droit d'asile, Convention européenne des droits de l'homme).",
   "arguments": {
    "a": "L'économie a besoin de travailleurs dans plusieurs secteurs (santé, bâtiment, restauration, agriculture), et les étudiants étrangers contribuent à la recherche et au rayonnement du pays.",
    "b": "Des flux élevés compliquent l'intégration, pèsent sur le logement et les services publics, et une large part de l'opinion souhaite les réduire."
   }
  },
  {
   "id": "sol",
   "theme": "immigration",
   "titre": "Accès à la nationalité",
   "aide": "Aujourd'hui, un enfant né en France de parents étrangers devient français à sa majorité s'il y a grandi, et peut le devenir avant, dès 13 ans, par une démarche volontaire.",
   "a": "Être né et avoir grandi en France devrait continuer de permettre de devenir français.",
   "b": "Être né en France ne devrait plus suffire pour devenir français (fin du droit du sol).",
   "axe": "soc",
   "sens": 1,
   "contexte": "Un enfant né en France de parents étrangers devient automatiquement français à 18 ans s'il réside en France et y a vécu au moins cinq ans depuis ses 11 ans. Il peut aussi le devenir avant sa majorité, par une démarche volontaire : dès 16 ans de lui-même, ou dès 13 ans à la demande de ses parents et avec son accord s'il vit en France depuis au moins cinq ans à partir de ses 8 ans. L'enfant né en France d'un parent lui-même né en France est français dès la naissance (double droit du sol). Le droit du sol a été restreint à Mayotte en 2018, puis de nouveau en 2025. Le supprimer partout supposerait de modifier la loi, voire la Constitution selon certains juristes.",
   "arguments": {
    "a": "Le droit du sol fait de l'enfance et de la scolarité en France le socle de la nationalité ; le supprimer créerait des jeunes étrangers dans leur propre pays.",
    "b": "La nationalité devrait reposer sur la filiation ou sur une démarche volontaire, plutôt que sur le seul fait d'être né et d'avoir vécu en France."
   }
  },
  {
   "id": "ame",
   "theme": "immigration",
   "titre": "Soins des étrangers sans titre de séjour",
   "aide": "L'Aide médicale d'État prend en charge les soins des étrangers en situation irrégulière.",
   "a": "L'Aide médicale d'État devrait être maintenue.",
   "b": "L'Aide médicale d'État devrait être supprimée ou limitée aux urgences.",
   "axe": "soc",
   "sens": 1,
   "contexte": "L'Aide médicale d'État (AME) prend en charge les soins des étrangers en situation irrégulière qui résident en France depuis au moins trois mois et ont de faibles ressources. Elle compte environ 450 000 bénéficiaires et coûte de l'ordre de 1,2 à 1,3 milliard d'euros par an, soit moins de 0,5 % des dépenses d'assurance maladie. Des rapports ont proposé de la réformer plutôt que de la supprimer.",
   "arguments": {
    "a": "Soigner tôt évite des maladies plus graves, des épidémies et des passages aux urgences plus coûteux ; c'est aussi une question de santé publique pour tous.",
    "b": "Un pays ne devrait pas financer les soins de personnes entrées ou restées illégalement ; une aide limitée aux urgences réduirait les dépenses et l'attractivité de l'immigration irrégulière."
   }
  },
  {
   "id": "prefnat",
   "theme": "immigration",
   "titre": "Logement social et aides",
   "a": "Les étrangers en situation régulière devraient avoir les mêmes droits que les Français.",
   "b": "Les Français devraient être prioritaires sur les étrangers.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Aujourd'hui, les étrangers en situation régulière ont en général accès aux mêmes prestations sociales et au logement social que les Français, parfois après une durée de séjour. Réserver des droits aux Français ou imposer de longues durées de résidence pose des questions de conformité à la Constitution et aux engagements européens et internationaux, selon de nombreux juristes.",
   "arguments": {
    "a": "Des étrangers en règle travaillent, cotisent et paient des impôts comme les Français ; les traiter différemment serait injuste et contraire au principe d'égalité.",
    "b": "La solidarité nationale devrait d'abord bénéficier aux citoyens ; une priorité aux Français réduirait aussi l'attrait des aides pour les candidats à l'immigration."
   }
  },
  {
   "id": "regul",
   "theme": "immigration",
   "titre": "Étrangers sans titre de séjour",
   "a": "Les étrangers sans titre de séjour qui travaillent, étudient ou ont des enfants scolarisés devraient pouvoir être régularisés.",
   "b": "Les régularisations d'étrangers entrés ou restés illégalement devraient être supprimées ou rester très exceptionnelles.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Chaque année, environ 30 000 étrangers sans titre de séjour sont régularisés, au cas par cas, par les préfets (travail, vie familiale, études des enfants). Une circulaire de janvier 2025 a durci les critères appliqués jusqu'alors. Le nombre de personnes en situation irrégulière est estimé à plusieurs centaines de milliers.",
   "arguments": {
    "a": "Des personnes qui vivent, travaillent et élèvent leurs enfants en France depuis des années sont déjà intégrées ; les régulariser leur donne des droits et met fin au travail non déclaré.",
    "b": "Régulariser des personnes entrées ou restées illégalement encourage de nouvelles arrivées irrégulières et affaiblit les règles du séjour."
   }
  },
  {
   "id": "regroup",
   "theme": "immigration",
   "titre": "Regroupement familial",
   "aide": "Le regroupement familial permet à un étranger installé en France de faire venir son conjoint et ses enfants.",
   "a": "Le regroupement familial devrait être maintenu dans ses conditions actuelles, voire facilité.",
   "b": "Le regroupement familial devrait être fortement restreint ou suspendu.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Le regroupement familial permet à un étranger installé régulièrement depuis au moins 18 mois, disposant de ressources stables et d'un logement adapté, de faire venir son conjoint et ses enfants mineurs. Il concerne de l'ordre de 15 000 personnes par an ; les autres titres pour motif familial (conjoints de Français, notamment) relèvent d'autres procédures. Le droit de mener une vie familiale normale est protégé par la Constitution et la Convention européenne des droits de l'homme.",
   "arguments": {
    "a": "Vivre avec sa famille est un droit fondamental ; les familles réunies s'intègrent mieux et les conditions actuelles sont déjà exigeantes.",
    "b": "Restreindre ou suspendre le regroupement familial réduirait l'immigration non choisie et laisserait le temps de mieux intégrer les personnes déjà présentes."
   }
  },
  {
   "id": "refimm",
   "theme": "immigration",
   "titre": "Décider de la politique migratoire",
   "a": "Elle devrait être décidée par le Parlement et le gouvernement, comme les autres politiques.",
   "b": "Elle devrait être soumise directement aux citoyens par référendum.",
   "contexte": "La Constitution (article 11) permet des référendums sur l'organisation des pouvoirs publics et sur la politique économique, sociale ou environnementale. Selon de nombreux juristes, un référendum sur l'immigration nécessiterait d'abord de réviser la Constitution. Le dernier référendum national date de 2005 (traité constitutionnel européen).",
   "arguments": {
    "a": "La politique migratoire touche aux droits fondamentaux et aux engagements internationaux ; elle relève du débat parlementaire, qui permet d'amender et de nuancer.",
    "b": "Sur un sujet aussi important et clivant, les citoyens devraient pouvoir trancher directement les grandes orientations."
   }
  },
  {
   "id": "prisons",
   "theme": "securite",
   "titre": "Réponse aux délits et aux crimes",
   "a": "La priorité devrait aller à la prévention, à la réinsertion et aux peines alternatives.",
   "b": "La priorité devrait aller à des peines plus sévères et à davantage de places de prison.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Fin 2025, les prisons françaises comptent plus de 84 000 détenus pour environ 62 000 places, une surpopulation régulièrement condamnée par les juridictions françaises et européennes. Un programme de construction de places est en cours. Les peines alternatives (bracelet électronique, travail d'intérêt général) se développent.",
   "arguments": {
    "a": "La prévention, la réinsertion et les peines alternatives réduisent davantage la récidive que l'enfermement, qui coûte cher et désocialise.",
    "b": "Des peines plus sévères et réellement exécutées dissuadent et protègent la population ; il faut des places de prison pour les appliquer."
   }
  },
  {
   "id": "mineurs",
   "theme": "securite",
   "titre": "Mineurs délinquants",
   "a": "La justice des mineurs devrait rester distincte de celle des adultes et privilégier l'éducation.",
   "b": "Les mineurs délinquants devraient être jugés plus vite et plus sévèrement, avec moins d'atténuation de peine liée à l'âge.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Les mineurs sont jugés selon un code spécifique (2021), qui privilégie l'éducation ; ils bénéficient d'une « excuse de minorité » qui réduit en principe les peines. Une loi de 2025 a durci certaines règles ; le Conseil constitutionnel en a censuré plusieurs dispositions au nom du principe de justice spécifique aux mineurs.",
   "arguments": {
    "a": "Un adolescent est encore en construction ; une réponse éducative adaptée évite d'ancrer des jeunes dans la délinquance, et ce principe a valeur constitutionnelle.",
    "b": "Certains mineurs commettent des actes graves ; une réponse plus rapide et plus ferme protégerait les victimes et rendrait la sanction plus lisible."
   }
  },
  {
   "id": "planchers",
   "theme": "securite",
   "titre": "Peines minimales",
   "a": "Le juge devrait rester libre de fixer la peine selon les faits et la personnalité de l'auteur, sans minimum imposé par la loi.",
   "b": "Des peines minimales obligatoires (« peines planchers ») devraient être instaurées, au moins pour les récidivistes ou les infractions graves.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Des peines planchers pour les récidivistes ont existé en France de 2007 à 2014 : le juge devait prononcer une peine minimale, sauf décision motivée. Elles ont été supprimées en 2014. Le principe constitutionnel d'individualisation des peines impose de laisser au juge une marge d'appréciation, ce qui limite la possibilité de peines strictement automatiques sans révision de la Constitution. Leur effet sur la récidive est discuté.",
   "arguments": {
    "a": "Le juge connaît le dossier et doit pouvoir adapter la peine ; des minimums automatiques remplissent des prisons déjà surpeuplées sans effet démontré sur la récidive.",
    "b": "Une peine minimale connue d'avance est dissuasive et garantit une réponse ferme et égale sur tout le territoire, notamment face à la récidive."
   }
  },
  {
   "id": "cannabis",
   "theme": "societe",
   "titre": "Cannabis",
   "a": "Le cannabis devrait rester interdit.",
   "b": "Le cannabis devrait être légalisé, avec une vente encadrée par l'État.",
   "axe": "soc",
   "sens": -1,
   "contexte": "Le cannabis est interdit en France ; sa consommation est sanctionnée, notamment par une amende forfaitaire de 200 €. La France reste parmi les pays européens où l'usage est le plus répandu. Une expérimentation du cannabis médical a été menée depuis 2021. Plusieurs pays (Canada, Allemagne, Malte, certains États américains) l'ont légalisé sous diverses formes.",
   "arguments": {
    "a": "Le cannabis présente des risques pour la santé, en particulier pour les jeunes ; légaliser banaliserait sa consommation sans faire disparaître le trafic.",
    "b": "La répression n'a pas réduit la consommation ; une vente encadrée permettrait de contrôler les produits, de prévenir et de priver les trafiquants de revenus."
   }
  },
  {
   "id": "finvie",
   "theme": "societe",
   "titre": "Fin de vie",
   "a": "La loi ne devrait pas autoriser l'aide active à mourir ; la priorité doit aller aux soins palliatifs.",
   "b": "Un malade en fin de vie devrait pouvoir demander une aide active à mourir, sous conditions strictes.",
   "axe": "soc",
   "sens": -1,
   "contexte": "La loi Claeys-Leonetti (2016) interdit l'euthanasie et le suicide assisté, mais permet, en fin de vie, une sédation profonde et continue jusqu'au décès. En 2025, l'Assemblée nationale a adopté en première lecture une proposition de loi créant une « aide à mourir » sous conditions strictes ; son examen parlementaire s'est poursuivi depuis. Plusieurs pays (Belgique, Pays-Bas, Suisse, Espagne…) autorisent une forme d'aide à mourir.",
   "arguments": {
    "a": "La priorité devrait être l'accès aux soins palliatifs, encore insuffisant ; une aide à mourir pourrait exercer une pression sur les personnes vulnérables.",
    "b": "Chaque personne devrait pouvoir choisir sa fin de vie face à des souffrances que la médecine ne soulage pas, dans un cadre strict."
   }
  },
  {
   "id": "surveil",
   "theme": "societe",
   "titre": "Surveillance de l'espace public",
   "a": "La reconnaissance faciale devrait être interdite dans l'espace public, pour protéger les libertés.",
   "b": "La police devrait pouvoir utiliser la reconnaissance faciale dans l'espace public, au moins dans certaines situations.",
   "axe": "soc",
   "sens": 1,
   "contexte": "La reconnaissance faciale en temps réel dans l'espace public n'est pas autorisée en France. Une vidéosurveillance « algorithmique » sans reconnaissance faciale a été expérimentée pour les Jeux olympiques de 2024. Le règlement européen sur l'IA interdit en principe l'identification biométrique en temps réel dans l'espace public, avec des exceptions (recherche de victimes, menace terroriste…).",
   "arguments": {
    "a": "La reconnaissance faciale permet une surveillance de masse qui menace la vie privée et les libertés, et ses erreurs touchent plus souvent certaines populations.",
    "b": "Utilisée dans un cadre limité, elle aiderait à retrouver des suspects ou des personnes disparues et à prévenir des attentats."
   }
  },
  {
   "id": "frexit",
   "theme": "monde",
   "titre": "Union européenne",
   "a": "La France devrait rester membre de l'Union européenne.",
   "b": "La France devrait quitter l'Union européenne, ou consulter les Français sur une sortie.",
   "contexte": "Un État peut quitter l'Union européenne en appliquant l'article 50 du traité, comme le Royaume-Uni l'a fait en 2020 après le référendum de 2016. La France est membre fondateur de la construction européenne et utilise l'euro depuis 1999 (2002 pour les pièces et billets).",
   "arguments": {
    "a": "L'Union apporte un grand marché, une monnaie stable, des financements et du poids face aux grandes puissances ; en sortir aurait un coût économique important, comme l'a montré le Brexit.",
    "b": "Quitter l'Union, ou au moins consulter les Français, rendrait au pays la maîtrise de ses lois, de sa monnaie, de ses frontières et de son commerce."
   }
  },
  {
   "id": "eurofed",
   "theme": "monde",
   "titre": "Avenir de l'Europe",
   "a": "Les États devraient garder la main et l'Union européenne avoir moins de pouvoirs.",
   "b": "L'Union européenne devrait être plus intégrée : défense commune, emprunt commun, décisions à la majorité.",
   "contexte": "Dans l'Union européenne, les décisions sur la fiscalité, la politique étrangère et la défense se prennent en principe à l'unanimité des États. En 2020, l'Union a emprunté en commun pour la première fois à grande échelle (plan de relance de 750 milliards d'euros). La défense reste surtout nationale et organisée dans le cadre de l'OTAN.",
   "arguments": {
    "a": "Les États doivent garder la main sur les décisions essentielles ; transférer plus de pouvoirs éloignerait les décisions des citoyens et de leurs élus nationaux.",
    "b": "Face aux États-Unis, à la Chine et à la Russie, seule une Europe plus intégrée pèse vraiment ; l'unanimité bloque souvent les décisions."
   }
  },
  {
   "id": "otan",
   "theme": "monde",
   "titre": "OTAN",
   "a": "La France devrait rester pleinement membre de l'OTAN.",
   "b": "La France devrait quitter l'OTAN, ou au moins son commandement militaire intégré.",
   "contexte": "L'OTAN est une alliance militaire, fondée en 1949, dont la France est membre. Elle a quitté son commandement militaire intégré en 1966 sous le général de Gaulle et l'a réintégré en 2009, tout en gardant une dissuasion nucléaire indépendante.",
   "arguments": {
    "a": "L'alliance garantit une défense collective face aux menaces, notamment russes ; en sortir isolerait la France et affaiblirait la sécurité européenne.",
    "b": "L'OTAN place la France sous l'influence des choix américains ; en sortir, au moins du commandement intégré, renforcerait son indépendance diplomatique et militaire."
   }
  },
  {
   "id": "ukraine",
   "theme": "monde",
   "titre": "Guerre en Ukraine",
   "a": "La France devrait réduire son aide militaire et pousser avant tout à une négociation.",
   "b": "La France devrait maintenir ou renforcer son aide militaire à l'Ukraine.",
   "contexte": "Depuis l'invasion russe de février 2022, la France fournit à l'Ukraine une aide militaire (équipements, formation) et financière, en partie dans le cadre de l'Union européenne. Les discussions sur un cessez-le-feu et sur les garanties de sécurité d'après-guerre se sont multipliées depuis 2025.",
   "arguments": {
    "a": "Prolonger l'aide militaire prolonge aussi la guerre et ses risques d'escalade ; la priorité devrait aller à une solution négociée.",
    "b": "Soutenir l'Ukraine, c'est empêcher qu'une agression soit récompensée et protéger la sécurité de l'Europe ; seul un rapport de force permet une paix durable."
   }
  },
  {
   "id": "defense",
   "theme": "monde",
   "titre": "Budget des armées",
   "a": "Le budget des armées devrait rester proche de son niveau actuel.",
   "b": "Le budget des armées devrait atteindre 3 % de la richesse nationale ou plus.",
   "contexte": "La loi de programmation militaire 2024-2030 prévoit 413 milliards d'euros ; le budget des armées dépasse 2 % du PIB. En 2025, les membres de l'OTAN se sont engagés à porter leurs dépenses de défense à 5 % du PIB d'ici 2035, dont 3,5 % pour les armées proprement dites.",
   "arguments": {
    "a": "Augmenter fortement le budget militaire pèserait sur les autres dépenses publiques ou sur la dette, alors que l'effort a déjà été relevé.",
    "b": "Le retour de la guerre en Europe et l'incertitude sur le soutien américain imposent de renforcer rapidement les capacités militaires."
   }
  },
  {
   "id": "servnat",
   "theme": "monde",
   "titre": "Service national",
   "aide": "Aujourd'hui, le service militaire obligatoire est suspendu depuis 1997 ; les formes d'engagement des jeunes reposent sur le volontariat.",
   "a": "L'engagement des jeunes au service du pays devrait rester volontaire (service civique, service militaire volontaire, réserve).",
   "b": "Un service national obligatoire, civil ou militaire, devrait être instauré pour tous les jeunes.",
   "contexte": "La conscription a été suspendue (et non supprimée) par la loi de 1997 : il reste un recensement et une Journée défense et citoyenneté obligatoires. Le service civique (6 à 12 mois, indemnisé) et le service national universel lancé en 2019 sont restés volontaires ; la généralisation du SNU a été abandonnée. Un nouveau service militaire volontaire de dix mois a été annoncé fin 2025. Plusieurs pays européens ont rétabli ou envisagent de rétablir une forme de service obligatoire.",
   "arguments": {
    "a": "Un service obligatoire coûterait cher, mobiliserait l'encadrement des armées et contraindrait des jeunes, alors que le volontariat attire des personnes motivées.",
    "b": "Un service commun à toute une classe d'âge renforcerait la cohésion nationale, la mixité sociale et la capacité du pays à faire face aux crises."
   }
  },
  {
   "id": "nucle",
   "theme": "environnement",
   "titre": "Nucléaire",
   "a": "La France devrait réduire progressivement la part du nucléaire.",
   "b": "La France devrait construire de nouveaux réacteurs nucléaires.",
   "contexte": "Le nucléaire produit environ 65 à 70 % de l'électricité française, avec 57 réacteurs. L'EPR de Flamanville a été raccordé au réseau en 2024. Un programme de six nouveaux réacteurs (EPR2) a été lancé, avec l'option de huit autres ; les premiers ne sont pas attendus avant le milieu des années 2030.",
   "arguments": {
    "a": "Les déchets, le risque d'accident et les retards et surcoûts des nouveaux chantiers plaident pour réduire la part du nucléaire au profit des énergies renouvelables.",
    "b": "Le nucléaire produit une électricité pilotable et bas carbone ; de nouveaux réacteurs sont nécessaires pour remplacer le parc vieillissant et électrifier l'économie."
   }
  },
  {
   "id": "enr",
   "theme": "environnement",
   "titre": "Éolien et solaire",
   "a": "L'éolien et le solaire devraient être limités, en raison de leur coût et de leur impact sur les paysages.",
   "b": "L'éolien et le solaire devraient être développés massivement.",
   "axe": "soc",
   "sens": -1,
   "contexte": "L'éolien et le solaire ont fourni environ 13 % de l'électricité française en 2024, une part qui augmente chaque année. Leurs coûts de production ont fortement baissé, mais leur production dépend de la météo et demande des moyens de stockage ou de secours. Les projets éoliens suscitent souvent des oppositions locales.",
   "arguments": {
    "a": "L'éolien et le solaire sont intermittents, abîment les paysages et coûtent cher en subventions et en réseaux, alors que la France dispose déjà d'une électricité bas carbone.",
    "b": "Les renouvelables se déploient vite, à coût bas, et sont nécessaires pour remplacer les énergies fossiles en attendant les nouveaux réacteurs."
   }
  },
  {
   "id": "taxeco",
   "theme": "environnement",
   "titre": "Fiscalité écologique",
   "a": "Les taxes sur les activités polluantes ne devraient pas augmenter, pour préserver le pouvoir d'achat.",
   "b": "Les activités les plus polluantes devraient être davantage taxées, pour réduire les émissions.",
   "axe": "soc",
   "sens": -1,
   "contexte": "La taxe carbone française, intégrée aux taxes sur l'énergie, est gelée depuis 2018 et le mouvement des Gilets jaunes. Les industries les plus polluantes paient déjà leurs émissions via un marché européen du carbone, qui doit être étendu aux carburants et au chauffage dans les prochaines années (au plus tôt en 2027).",
   "arguments": {
    "a": "Taxer la pollution pèse lourdement sur les ménages qui n'ont pas d'alternative (voiture, chauffage au fioul) et alimente la colère sociale.",
    "b": "Faire payer la pollution est un moyen efficace de réduire les émissions ; les recettes peuvent être redistribuées aux ménages modestes."
   }
  },
  {
   "id": "pesti",
   "theme": "environnement",
   "titre": "Pesticides",
   "a": "Les pesticides autorisés devraient le rester tant qu'il n'existe pas d'alternative pour les agriculteurs.",
   "b": "Le glyphosate devrait être interdit et l'agriculture sortir des pesticides de synthèse.",
   "axe": "soc",
   "sens": -1,
   "contexte": "Le glyphosate est autorisé dans l'Union européenne jusqu'en 2033 ; la France en a restreint certains usages. En 2025, le Conseil constitutionnel a censuré la réintroduction d'un néonicotinoïde (l'acétamipride) prévue par la loi dite « Duplomb ». Les plans de réduction des pesticides n'ont pas atteint leurs objectifs.",
   "arguments": {
    "a": "Interdire sans solution de remplacement fragilise les agriculteurs face à des concurrents étrangers qui, eux, peuvent les utiliser.",
    "b": "Les pesticides de synthèse ont des effets sur la santé et la biodiversité ; il faut organiser la sortie et accompagner les agriculteurs."
   }
  },
  {
   "id": "zfe",
   "theme": "environnement",
   "titre": "Circulation dans les grandes villes",
   "aide": "Les zones à faibles émissions (ZFE) limitent l'accès des véhicules les plus polluants à certaines agglomérations.",
   "a": "Les zones à faibles émissions devraient être maintenues, pour réduire la pollution de l'air.",
   "b": "Les zones à faibles émissions devraient être supprimées ou suspendues, car elles pénalisent les ménages qui ne peuvent pas changer de véhicule.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Les zones à faibles émissions (ZFE) restreignent l'accès des véhicules les plus anciens, selon la vignette Crit'Air, dans certaines agglomérations. En 2025, les députés ont voté leur suppression dans un projet de loi de simplification ; leur avenir reste débattu. La pollution de l'air est associée à des dizaines de milliers de décès prématurés par an en France, selon Santé publique France.",
   "arguments": {
    "a": "Les ZFE réduisent la pollution de l'air dans les villes, qui a des effets importants sur la santé des habitants.",
    "b": "Les ZFE pénalisent les ménages modestes et périurbains qui ne peuvent pas changer de voiture, et renforcent la fracture entre villes et campagnes."
   }
  },
  {
   "id": "vierep",
   "theme": "democratie",
   "titre": "Constitution",
   "a": "La Constitution actuelle devrait être conservée, quitte à la modifier sur certains points.",
   "b": "Une nouvelle Constitution devrait être rédigée.",
   "contexte": "La Constitution de la Ve République date de 1958. Elle a été révisée 25 fois, la dernière en 2024 pour y inscrire la liberté de recourir à l'interruption volontaire de grossesse. Une nouvelle Constitution supposerait par exemple une assemblée constituante ou un référendum.",
   "arguments": {
    "a": "La Constitution actuelle assure la stabilité des institutions et peut être adaptée par révisions ciblées, comme cela a été fait de nombreuses fois.",
    "b": "Les institutions concentrent trop de pouvoir dans les mains du président ; une nouvelle Constitution permettrait de refonder la démocratie."
   }
  },
  {
   "id": "ric",
   "theme": "democratie",
   "titre": "Référendum",
   "a": "Les référendums devraient rester à l'initiative du président ou des parlementaires, comme aujourd'hui.",
   "b": "Les citoyens devraient pouvoir déclencher eux-mêmes un référendum, par pétition.",
   "contexte": "Depuis 2008, un « référendum d'initiative partagée » existe : il faut un cinquième des parlementaires et le soutien d'environ 4,8 millions d'électeurs (un dixième). Aucun n'a abouti à ce jour. Le référendum d'initiative citoyenne (RIC) permettrait aux citoyens de déclencher seuls un référendum, comme en Suisse ou en Italie (pour abroger une loi).",
   "arguments": {
    "a": "Les référendums simplifient des questions complexes et peuvent être instrumentalisés ; la démocratie représentative permet la délibération et le compromis.",
    "b": "Donner l'initiative aux citoyens renforce leur pouvoir entre deux élections et rapproche les décisions de la volonté populaire."
   }
  },
  {
   "id": "propor",
   "theme": "democratie",
   "titre": "Élection des députés",
   "a": "Les députés devraient rester élus au scrutin majoritaire, un par circonscription.",
   "b": "Les députés devraient être élus à la proportionnelle, au moins en partie.",
   "contexte": "Les députés sont élus au scrutin majoritaire à deux tours, un par circonscription. La proportionnelle n'a été utilisée qu'en 1986. Plusieurs présidents l'ont promise, au moins en partie, sans la mettre en place. Elle est utilisée pour les élections européennes et régionales.",
   "arguments": {
    "a": "Le scrutin majoritaire donne plus souvent des majorités claires et un lien direct entre un député et son territoire.",
    "b": "La proportionnelle représente plus fidèlement les votes des électeurs ; aujourd'hui, des partis importants obtiennent peu de sièges."
   }
  },
  {
   "id": "cedh",
   "theme": "democratie",
   "titre": "Droit national et droit européen",
   "aide": "La CEDH est la Convention européenne des droits de l'homme, appliquée par la Cour de Strasbourg (Conseil de l'Europe, distinct de l'Union européenne).",
   "a": "Les traités européens et la Convention européenne des droits de l'homme devraient continuer à primer sur la loi française, comme aujourd'hui.",
   "b": "La loi française devrait pouvoir primer sur le droit européen et la Convention européenne des droits de l'homme, notamment en matière d'immigration et de sécurité.",
   "axe": "soc",
   "sens": 1,
   "contexte": "Selon l'article 55 de la Constitution, les traités ratifiés ont une autorité supérieure aux lois ; les juges français écartent donc une loi contraire au droit de l'Union européenne ou à la Convention européenne des droits de l'homme, la Constitution restant au sommet de l'ordre juridique interne. Des décisions européennes ont par exemple limité certaines expulsions ou certains fichiers de police. Faire primer la loi nationale supposerait de réviser la Constitution et pourrait placer la France en contradiction avec ses engagements européens. En 2025, neuf États européens, dont l'Italie et le Danemark, ont demandé une réinterprétation de la Convention en matière d'expulsion.",
   "arguments": {
    "a": "Les engagements européens protègent les droits fondamentaux face aux majorités du moment et sont la condition du fonctionnement de l'Union ; les écarter isolerait la France.",
    "b": "Des juges européens étendent leurs interprétations au-delà de ce que la France a signé et bloquent des choix démocratiques ; le dernier mot devrait revenir au peuple et à ses représentants."
   }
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
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf",
     "note": "Brochure de l'été 2026 : dénonce « la mise en place d'un système par capitalisation » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "depense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf",
     "note": "Brochure de l'été 2026 opposée aux politiques d'austérité. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://votons-2027.fr/",
     "note": "Des centaines de milliers d'embauches dans les hôpitaux, Ehpad, écoles et transports publics Citation relayée par votons-2027.fr, qui l'attribue au dépliant de campagne ; absente de ce dépliant à la lecture : position constante de LO, source primaire 2027 non retrouvée.",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://votons-2027.fr/",
     "note": "Faire reposer la fiscalité sur les profits du capital, réquisitionner les profits Citation relayée par votons-2027.fr, qui l'attribue au dépliant de campagne ; absente de ce dépliant à la lecture : position constante de LO, source primaire 2027 non retrouvée.",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://votons-2027.fr/",
     "note": "Fiscalité reposant exclusivement sur la classe riche Citation relayée par votons-2027.fr, qui l'attribue au dépliant de campagne ; absente de ce dépliant à la lecture : position constante de LO, source primaire 2027 non retrouvée.",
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
     "source": "https://www.nathalie-arthaud.info/",
     "note": "« Les travailleurs devront exproprier les capitalistes » pour planifier l'économie (site de campagne, lu le 12/12/2026).",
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
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf",
     "note": "Défend la « liberté de circulation et d'installation » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf",
     "note": "« Régularisation de tous les sans-papiers » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "deduite",
     "source": "https://votons-2027.fr/",
     "note": "Dépénalisation du cannabis (consommateurs et vendeurs) Citation relayée par votons-2027.fr, qui l'attribue au dépliant de campagne ; absente de ce dépliant à la lecture : position constante de LO, source primaire 2027 non retrouvée.",
     "date": "2026-12-12"
    },
    "finvie": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://votons-2027.fr/",
     "note": "Permettre le suicide assisté et l'euthanasie avec garde-fous Citation relayée par votons-2027.fr, qui l'attribue au dépliant de campagne ; absente de ce dépliant à la lecture : position constante de LO, source primaire 2027 non retrouvée.",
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
     "note": "« Les budgets militaires et les profits des marchands d'armes explosent » ; « ne nous laissons pas embrigader » (dépliant de campagne, lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "capital": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne de Lutte ouvrière (imposition des profits et des grandes fortunes) ; pas de mesure 2027 précise trouvée sur la flat tax.",
     "date": "2026-12-13"
    }
   },
   "miseAJour": "2026-12-13"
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
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme",
     "note": "« Nous rétablirons des peines planchers pour les auteurs récidivistes » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://upr.fr/notre-programme",
     "note": "Sortie de l'Union européenne ; « Nous retirerons la France de certains articles de la Convention européenne des Droits de l'Homme » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": -2,
     "statut": "deduite",
     "source": "https://upr.fr/notre-programme/programme-2017",
     "note": "Programme de l'UPR (version 2017, toujours en ligne) : « Renforcer la loi […] SRU et renforcer les sanctions financières contre les municipalités qui se refusent à la construction de logements sociaux » ; non confirmé pour 2027.",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
  },
  {
   "id": "attal",
   "nom": "Gabriel Attal",
   "parti": "Renaissance",
   "site": "https://attalpresident.fr/",
   "resume": "Quatre priorités : école, travail et salaires, maîtrise des frontières, intelligence artificielle. Déficit sous 3 %, pas de hausse d'impôts, 100 000 postes publics en moins. « Constitution du travail », 13e mois pour les classes moyennes. Immigration de travail à points et quotas annuels. Europe plus intégrée entre États volontaires, soutien militaire à l'Ukraine, relance du nucléaire. Journée référendaire annuelle. Programme détaillé mis en ligne (mise à jour du 12 décembre 2026) : groupes de niveau au collège, âge légal remplacé par la durée de cotisation avec un pilier de capitalisation, un mois de service civique obligatoire, effort de défense porté à 3,5 % du PIB en 2035.",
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
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/travail",
     "note": "Programme : « Supprimer le plafond légal d'heures supplémentaires » ; semaine en quatre jours encouragée sans baisse du temps de travail. (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "note": "« Une réforme de l'assurance chômage qui incite au travail » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "rsa": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "r62": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/travail",
     "note": "Programme : « Retraites : supprimer l'âge légal au profit de la durée de cotisation » ; pas de retour à 62 ans, le départ dépendrait de la seule durée de cotisation. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/mesures/capitalisation-startups",
     "note": "Programme : « introduire un véritable pilier de capitalisation dans le système de retraite, à côté de la répartition », pour chaque salarié et dès la naissance (plan d'épargne retraite de 1 000 €) (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "depense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/finances-publiques",
     "note": "Programme : « Zéro déficit public en 2037 », déficit sous 3 % avant 2032, « 150 milliards d'euros d'économies », règle d'or budgétaire dans la Constitution. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "fonct": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/mesures/cent-mille-postes-en-moins",
     "note": "Mesure : « Supprimer cent mille postes dans l'État et les collectivités, par départs volontaires et non-remplacement » (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/economie",
     "note": "Programme : « l'impôt sur les sociétés maintenu à 25 % » et baisse prioritaire des impôts de production, à commencer par la CVAE. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "isf": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/mesures/aucune-hausse-impots",
     "note": "Mesure : « Aucune hausse d'impôts pendant les cinq ans du mandat » ; pas de hausse de la fiscalité de l'héritage ni de l'assurance-vie (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/familles",
     "note": "Programme : « Aucune hausse d'impôt sur l'héritage » et « Faciliter les donations aux nouvelles générations » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/economie",
     "note": "Programme : « Des aides directes ciblées plutôt que des baisses de taxes » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "source": "https://attalpresident.fr/programme/mesures/immigration-systeme-a-points",
     "note": "Mesure : immigration choisie par système à points et quotas votés par le Parlement, « accueillir moins pour accueillir mieux » (relevé le 18/12/2026).",
     "date": "2026-12-18"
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
     "source": "https://attalpresident.fr/programme/thematiques/familles",
     "note": "Programme : « Durcir les règles du regroupement familial » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "refimm": {
     "valeur": 0,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/justice",
     "note": "Programme : « Construire prisons et centres de rétention par une loi d'urgence », « Supprimer les remises de peine et les aménagements des multirécidivistes », « Supprimer le juge de l'application des peines » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "« Création d'États-Unis d'Europe autour de pays volontaires » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "eurofed": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "« Création d'États-Unis d'Europe autour de pays volontaires, avec une intégration économique renforcée » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "otan": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/actualites/gabriel-attal-se-rend-en-ukraine",
     "note": "Déplacement à Kyiv (17-18/12/2026) : maintenir le soutien européen à l'Ukraine et mobiliser les avoirs russes gelés pour financer l'effort de guerre ukrainien (relevé le 18/12/2026).",
     "date": "2026-12-17"
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/defense",
     "note": "Programme : « Porter l'effort de défense à 3 % du PIB en 2032 puis 3,5 % en 2035 » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "« Construction de 14 nouveaux réacteurs nucléaires » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "enr": {
     "statut": "sourcee",
     "valeur": 1,
     "source": "https://attalpresident.fr/actualites/electrifier-la-france-plan-messmer-gabriel-attal",
     "note": "Plan Messmer II : priorité aux 14 EPR2, mais « l'hydraulique, le solaire, l'éolien, les gaz renouvelables et la géoénergie doivent accélérer aussi » (relevé le 25/12/2026).",
     "date": "2026-12-23"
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
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/mesures/journee-referendaire-annuelle",
     "note": "Mesure : une journée référendaire annuelle sur des questions « préparées avec les citoyens, les partis politiques et les partenaires sociaux », sans référendum déclenché par pétition (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "capital": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme",
     "note": "Le programme met en avant « la flat tax et la suppression de l'ISF, qui ont restauré l'attractivité » du pays. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "college": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/mesures/groupes-de-niveau-college",
     "note": "Programme (mis à jour le 12/12/2026) : « Rétablir dès 2027 les groupes de niveau en français et en mathématiques au collège » ; « Le collège unique promettait d'élever le niveau de tous […] Cette promesse n'est pas tenue » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "planchers": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de ses propositions pénales (comparution immédiate des mineurs récidivistes, perpétuité réelle pour certains crimes) ; pas de mention explicite des peines planchers.",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne pro-européenne de Renaissance ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "servnat": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://attalpresident.fr/programme/thematiques/democratie",
     "note": "Programme : « Un mois de service civique obligatoire avant 25 ans » (service court et civil) (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-25"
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
   "miseAJour": "2026-12-17",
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
    "sru": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/chapitre/partie-5/",
     "note": "Programme : préférer « les petites unités disséminées aux grands ensembles […], quitte à réviser les critères de la loi pour en laisser le temps aux communes » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "servnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://becht2027.fr/chapitre/partie-7/",
     "note": "Programme : « chaque Français consacrera, au cours de sa vie active, 10 mois à la protection de la Nation », à côté du service militaire volontaire. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/chapitre/partie-5/",
     "note": "Programme : « Chacun pourra compléter sa pension par une épargne de capitalisation, que parents et grands-parents pourront abonder en franchise d'impôt » (complément volontaire) (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/chapitre/partie-4/",
     "note": "Programme : « Permettre à chacun de se constituer un petit patrimoine et de le transmettre à ses enfants sans être écrasé par les droits de succession » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "taxener": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://becht2027.fr/projet-france/videos/",
     "note": "Vidéo de campagne : « Je propose des taxes flottantes pour amortir les hausses à la pompe, une baisse du prix de l'électricité » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   }
  },
  {
   "id": "bertrand",
   "nom": "Xavier Bertrand",
   "parti": "Nous France",
   "site": "https://www.nousfrance.fr/",
   "resume": "Candidat indépendant (intention annoncée le 26 août 2026, déclaration formelle toujours attendue au 1er janvier 2027), refuse toute primaire. Baisse des impôts de production financée par la réduction des dépenses, refus de l'ISF. Quotas d'immigration fixés par le Parlement, révision constitutionnelle par référendum, fin du droit du sol, expulsion des étrangers condamnés. Retraite : ni report de l'âge de départ ni capitalisation, autre voie annoncée sans détail (30 décembre 2026). Contre la proportionnelle intégrale. Programme complet pas encore publié.",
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
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/2026/12/xavier-bertrand-les-jeux-ne-sont-pas-faits-le-figaro/",
     "note": "« Une autre voie que le report de l'âge de départ » : ni recul annoncé, ni retour à 62 ans (30 décembre 2026).",
     "date": "2027-01-01"
    },
    "capi": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.nousfrance.fr/2026/12/xavier-bertrand-les-jeux-ne-sont-pas-faits-le-figaro/",
     "note": "Sur les retraites, « une autre voie que le report de l'âge de départ ou la capitalisation » ; « sauver le système actuel » (30 décembre 2026).",
     "date": "2027-01-01"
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
    },
    "planchers": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de sa proposition de « rétablir les courtes peines de prison » ; pas de mention explicite des peines planchers trouvée.",
     "date": "2026-12-13"
    }
   },
   "miseAJour": "2027-01-01"
  },
  {
   "id": "billetdoux",
   "nom": "Augustin Billetdoux",
   "parti": "Sans parti",
   "resume": "Candidature annoncée en septembre 2025, recensée par Hémicycle et LCP ; aucun programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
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
     "note": "SMIC déconcentré, avec un seuil national relevé à 1 500 € net (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Dégressivité des allocations chômage dès la première année, caisse de sécurité professionnelle (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "rsa": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "RSA sans condition, versé automatiquement et étendu dès 18 ans (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Baisse des cotisations sociales sur les salaires financée par une TVA sociale (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Rétablissement de l'ISF (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Fin des droits de succession pour 90 % des foyers, taxation très forte au-delà de 40 millions d'euros (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Nationalisation de la distribution d'électricité et de l'eau, pôle public de l'armement (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Blocage des négociations de traités de libre-échange, taxe kilométrique aux frontières (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Rétablissement des prix planchers garantis (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "marchelec": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Fin de la concurrence dans le secteur énergétique (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Regroupement familial soumis à conditions (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "prisons": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« fin du modèle Badinter » : peines réelles, exécution des courtes peines (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "cannabis": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Monopoles d'État sur la distribution d'alcool, de tabac et de toute autre drogue (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "frexit": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Sortie de l'Union européenne et de l'euro (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Sortie de l'OTAN (commandement intégré ou traité) (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Construction de 14 EPR2 (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Interdiction en cinq ans des pesticides cancérogènes de catégorie 1 et des perturbateurs endocriniens (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Application publique pour proposer des référendums et des révocations à toutes les échelles (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "licen": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Possibilité d'un licenciement simple avec préavis », par référendum unifiant les statuts de travail. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Objectif d'excédent » budgétaire et « baisse des dépenses », avec une imposition renforcée du dernier décile. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Obligations d'exercice en zones sous-dotées » et « régulation de l'installation » des médecins. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "parcoursup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Fin des MIG (ex-SNU) et de Parcoursup » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "regul": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Régularisations maintenues, sous « critères objectivables d'intégration » et obligations de service à la nation. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "ukraine": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Arrêt des livraisons d'armes à l'Ukraine » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "zfe": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "« Abolition des Zones à Faibles Émissions » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "vierep": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Référendum convoquant une assemblée constituante, élue aux deux tiers à la proportionnelle et tirée au sort pour un tiers. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Critique de la politique ayant « favoris[é] les énergies intermittentes » au détriment du nucléaire. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "college": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de sa proposition d'une sélection à l'entrée au lycée conditionnée au brevet ; pas de position trouvée sur le collège unique lui-même.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de sa proposition de « fin du modèle Badinter : peines réelles, exécution des peines courtes » ; pas de mention explicite des peines planchers.",
     "date": "2026-12-13"
    },
    "servnat": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://ruches.org/le-projet",
     "note": "Projet : « Référendum proposant un service militaire obligatoire pour tous, avec options civile et militaire » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
  },
  {
   "id": "cheve",
   "nom": "Joël Chevé",
   "parti": "La France adulte",
   "resume": "Candidature recensée par Hémicycle et LCP ; aucun programme ni site de campagne trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "collovati",
   "nom": "Christian Collovati",
   "parti": "Sans parti",
   "resume": "Candidature recensée par Hémicycle et LCP ; aucun programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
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
     "note": "Capital de 10 000 € par nouveau-né, bloqué jusqu'à la retraite dans un fonds public de capitalisation (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "40 Md€ d'économies par an (agences, millefeuille administratif) (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "Exclure la résidence principale de l'IFI (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer les droits de succession sur la résidence principale, doubler les plafonds de donation (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Renationaliser les autoroutes sans indemnité, garder les barrages chez EDF (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "État stratège pour une IA française, visa « IA et Tech » (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "Uniforme obligatoire (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Réformer Parcoursup pour le rendre équitable et transparent (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "Supprimer les aides sociales non contributives pour les étrangers, préférence nationale dans les marchés publics (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer la régularisation des étrangers en situation irrégulière (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "regroup": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Limiter strictement le regroupement familial (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "Mesures coercitives pour les mineurs délinquants violents (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "Sortir du commandement intégré de l'OTAN (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
     "note": "EPR2 et petits réacteurs accélérés, nucléaire à 70 % minimum (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "Supprimer les aides à l'éolien et au solaire (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/actualite/liberons-la-france-%c2%b7-discours-de-rentree-de-nicolas-dupont-aignan/",
     "note": "Discours de rentrée : dénonce « une nouvelle taxe carbone qui fera exploser les prix de l'énergie » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "note": "Suppression définitive des ZFE (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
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
    "rsa": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/projet/sante/",
     "note": "« Conditionner l'accès aux aides sociales à la volonté d'insertion dans la société » et délai de carence de 5 ans pour l'aide au logement et le RSA. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/projet/sante/",
     "note": "Bourse pour les étudiants en médecine en échange d'un engagement à s'installer en zone sous-dotée pendant 5 ans : incitation plutôt qu'obligation. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "indexsal": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/projet/economie-travail/",
     "note": "« Réindexer les pensions de retraite et les traitements des fonctionnaires sur l'inflation » (pas d'indexation générale des salaires privés) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "college": {
     "valeur": 1,
     "statut": "deduite",
     "note": "Déduit de sa proposition de « réserver l'accès au lycée à l'obtention du brevet » ; pas de position trouvée sur le collège unique lui-même.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/notre-projet/",
     "note": "« Instaurer des peines planchers d'une implacable sévérité » pour certaines violences. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.dupontaignan.fr/",
     "note": "« Primauté du droit français sur le droit européen » ; le site veut aussi lever les blocages dus aux « arrêts de la CJUE ou de la CEDH » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/projet/logement/",
     "note": "Projet de Debout la France : « Adapter la loi Solidarité et renouvellement urbain (SRU) en incluant les logements en accession sociale dans le quota des logements sociaux » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "servnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.debout-la-france.fr/projet/defense/",
     "note": "Projet de Debout la France : « un service national obligatoire de 3 mois » pour tous les jeunes de 18 ans, avec option militaire d'un an. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
  },
  {
   "id": "durif",
   "nom": "Sylvain Durif",
   "parti": "Sans parti",
   "resume": "Candidature personnelle recensée par Hémicycle et Public Sénat ; aucun programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "egger",
   "nom": "Clara Egger",
   "parti": "Solution démocratique",
   "resume": "Politiste, cofondatrice de Solution démocratique. Candidature centrée sur le référendum d'initiative citoyenne, y compris constituant ; programme détaillé non publié à la date du relevé.",
   "positions": {
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://votons-2027.fr/candidats/egger/programme",
     "note": "Fondatrice de Solution démocratique, mouvement dont l'objet est le référendum d'initiative citoyenne, y compris constituant (fiche votons-2027.fr) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-13"
  },
  {
   "id": "glucksmann",
   "nom": "Raphaël Glucksmann",
   "parti": "Place publique (investi par PS, Place publique et GRS)",
   "site": "https://glucks2027.fr/",
   "resume": "Candidat du PS et de Place publique, désigné par la primaire d'octobre 2026 ; soutenu depuis le 3 décembre 2026 par Karim Bouamrane, qui a retiré sa propre candidature. Taxe Zucman et taxation des plus gros héritages pour financer une hausse des salaires nets. Retour de l'âge légal de départ à 62 ans, SMIC à 1 690 € net (projet du PS). Fonds européen de défense de 500 Md€ financé par emprunt commun, fin du veto, dissuasion nucléaire française étendue à l'UE, forte hausse de l'aide militaire à l'Ukraine. Prolongation du parc nucléaire existant, nouveaux EPR2 seulement après examen de la Cour des comptes. Soutiens de Bernard Cazeneuve (18 décembre 2026) et d'Amine Kessaci (22 décembre).",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : porter le SMIC à 1 690 € net. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : retour de l'âge légal à 62 ans. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capi": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "« nous réaffirmons le rôle central du régime par répartition » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS jugé « plutôt pour » la généralisation de l'encadrement des loyers par Hémicycle. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS favorable à la régulation de l'installation des médecins. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : défendre l'Aide médicale d'État. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS opposé à la restriction du regroupement familial. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS favorable à l'aide active à mourir. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "surveil": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "frexit": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS opposé à une sortie de l'Union européenne. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "eurofed": {
     "valeur": 2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "otan": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS opposé à une sortie de l'OTAN. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS jugé « plutôt pour » de nouveaux réacteurs par Hémicycle. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
    },
    "capital": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : « Supprimer le prélèvement forfaitaire unique (« flat tax ») » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "college": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de l'opposition du PS aux groupes de niveau ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de la position du PS, qui les a supprimées en 2014 ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : « Réaffirmer l'intangibilité du droit à la vie privée et familiale qui procède de la Convention européenne des droits de l'homme » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "temps": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : réduction progressive du temps de travail, expérimentation de la semaine de quatre jours. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : reprise en main publique des autoroutes. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "cannabis": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://projet-socialiste.fr/",
     "note": "Projet du PS : ouvrir un débat national sur la légalisation encadrée du cannabis. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    }
   },
   "miseAJour": "2027-01-01"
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
     "source": "https://anasse2027.fr/programme",
     "note": "« SMIC à 2000 € net ».",
     "date": "2027-01-01"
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
     "source": "https://anasse2027.fr/programme",
     "note": "Retraite à 60 ans, et 55 ans pour les métiers pénibles.",
     "date": "2027-01-01"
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
    },
    "capital": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Demande « une forte augmentation de la progressivité de l'impôt, jusqu'à 100% sur les revenus du capital » au-delà d'un seuil. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "servnat": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://anasse2027.fr/programme",
     "note": "Programme : « Non au SNU et à la militarisation de nos écoles et de nos facs » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2027-01-01"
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
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "lassalle",
   "nom": "Jean Lassalle",
   "parti": "Résistons !",
   "resume": "Ancien député des Pyrénées-Atlantiques, candidat en 2017 et 2022. Candidature recensée par Hémicycle ; aucun programme 2027 trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "legendre",
   "nom": "Jean-François Legendre",
   "parti": "À nous maintenant",
   "resume": "Candidature recensée par Hémicycle et LCP ; aucun programme ni site de campagne trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "lepen",
   "nom": "Marine Le Pen",
   "parti": "Rassemblement national",
   "site": "https://marinelepen.com/",
   "resume": "Priorité nationale inscrite dans la Constitution, référendum sur l'immigration et quotas votés par le Parlement, fin du droit du sol. Abrogation de la réforme des retraites au 1er janvier 2028, départ modulé entre 60 et 62 ans, pilier de capitalisation obligatoire. Plus de nucléaire et moratoire sur les renouvelables. Contribution nette au budget européen plafonnée. Coupure de l'aide financière à l'Ukraine, maintien d'une aide matérielle et maintien dans l'OTAN. Condamnée en appel dans l'affaire des assistants parlementaires du RN : la Cour de cassation a rejeté ses questions prioritaires de constitutionnalité le 16 décembre 2026 et examinera son pourvoi le 4 mars 2027, avant le premier tour.",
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
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/petitions",
     "note": "Pétition du parti : « Non à la réforme injuste de l'assurance chômage ! » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/actualites/marine-le-pen-presente-sa-reforme-pour-reparer-le-systeme-de-retraites",
     "note": "Abrogation de la réforme des retraites au 1er janvier 2028 ; départs deux à trois ans plus tôt qu'avec la réforme Borne selon l'âge du premier emploi.",
     "date": "2027-01-01"
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/actualites/marine-le-pen-presente-sa-reforme-pour-reparer-le-systeme-de-retraites",
     "note": "« Pilier de capitalisation obligatoire », géré par la Caisse des dépôts et financé par des cotisations patronales réorientées.",
     "date": "2027-01-01"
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
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/22-mesures",
     "note": "« Rétablir les peines planchers pour que tout criminel et délinquant aient une sanction » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://rassemblementnational.fr/communiques/conseil-de-leurope-lideologie-au-detriment-de-la-securite",
     "note": "Le RN affirme « son attachement à la primauté de la Constitution française en matière de sécurité et de justice » face au droit européen. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://marinelepen.com/actualites/liberer-la-construction-au-grand-oral-de-la-construction-marine-le-pen-presente-son-plan-pour-le-logement",
     "note": "Plan logement : « On supprime la loi SRU, on supprime la loi ZAN, on supprime les contraintes du DPE » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2027-01-01"
  },
  {
   "id": "lisnard",
   "nom": "David Lisnard",
   "parti": "Nouvelle Énergie",
   "site": "https://www.unenouvelleenergie.fr/",
   "resume": "Dépense publique sous 50 % du PIB en dix ans (jusqu'à 200 Md€ d'économies par an), étage de retraite par capitalisation obligatoire, âge légal à 65 ans dans le programme mais âge de départ « choisi librement » selon le discours de Lyon, suppression des droits de succession entre parents et enfants. Titres de séjour divisés par huit, suppression de l'AME, délit de séjour irrégulier rétabli. Défense au-delà de 3 % du PIB, maintien dans l'OTAN, soutien à l'Ukraine. Légalisation encadrée du cannabis. Contre l'aide à mourir. Premier grand meeting à Lyon le 13 décembre 2026 : baisse de 3 points de la CSG des actifs, sortie des 35 heures, plan de 80 Md€ d'économies dès 2028, majorité pénale à 16 ans, liberté d'installation des médecins, primauté de la souveraineté populaire sur les arrêts de la CEDH.",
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
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Programme opposé à la réduction du temps de travail. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, mesures rappelées au meeting de Lyon du 13 décembre 2026 : fin du cumul des minima sociaux, avec « l'équivalent d'une allocation sociale unique plafonnée pour garantir un écart en faveur des revenus du travail » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/",
     "note": "Programme de Nouvelle Énergie : « la norme de l'âge légal de 65 ans est un impératif national urgent », avant une réforme combinant répartition et capitalisation ; au meeting de Lyon, âge de départ « choisi librement » selon les cotisations (relevé le 18/12/2026).",
     "date": "2026-12-18"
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
     "statut": "sourcee",
     "valeur": 2,
     "source": "https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/",
     "note": "« Nous réduirons la masse salariale en ne remplaçant plus l'ensemble des cinq cent mille départs annuels » ; environ 400 000 à 450 000 agents publics de moins sur le quinquennat (BFMTV, 22/11/2026, relevé le 25/12/2026).",
     "date": "2026-12-25"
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
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-privatiser-les-services-publics/",
     "note": "« France 2, qui a une valeur commerciale, soit privatisée » ; déléguer au privé ce qui peut l'être, à condition qu'il y ait concurrence.",
     "date": "2027-01-01"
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
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Programme jugé « plutôt contre » l'encadrement des loyers par Hémicycle. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "medecins": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : « la liberté d'installation des médecins, accompagnée d'incitations contre les déserts médicaux » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Programme : davantage de places de prison et fin des réductions de peine automatiques. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "mineurs": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : abaissement de la majorité pénale à 16 ans, « avec la possibilité d'écarter l'excuse de minorité dès 13 ans pour les crimes les plus graves » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Programme opposé à une Union européenne plus intégrée. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Programme favorable à de nouveaux réacteurs nucléaires. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "enr": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-une-ecologie-pragmatique-et-non-punitive/",
     "note": "Questions-réponses : l'énergie à privilégier est « l'hydroélectrique et le nucléaire » ; le nucléaire « doit concentrer les investissements » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
    },
    "capital": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de son programme, qui veut « supprimer les surcharges sur le capital et le travail » ; pas de mesure précise sur le prélèvement forfaitaire trouvée.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "Veut « rétablir les peines planchers pour les récidivistes » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/",
     "note": "« Inscrire la primauté du droit national en matière migratoire dans la Constitution afin de rendre inapplicables les décisions de la CJUE et de la CEDH contraires à l'intérêt national » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "prefnat": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : prestations sociales non contributives conditionnées à dix ans de résidence régulière (condition de résidence, et non de nationalité) (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "surveil": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : généralisation de l'analyse vidéo par l'IA et « des drones jour et nuit pour suivre les casseurs » ; pas de mention explicite de la reconnaissance faciale. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "ric": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : abaisser le seuil du référendum d'initiative partagée et élargir l'article 11 de la Constitution ; pas de RIC proprement dit. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "refimm": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
     "note": "LCP, meeting de Lyon : élargir l'article 11 de la Constitution pour consulter les Français par référendum « sur l'immigration, l'organisation territoriale ou la justice pénale des mineurs » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "sru": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/",
     "note": "Programme : « la suppression de l'article 55 de la loi SRU […] obligeant les communes à disposer de 20 % et bientôt 25 % de logements sociaux » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "protec": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-les-agriculteurs/",
     "note": "Questions-réponses : il « fallait garder l'essentiel de l'accord du Mercosur », en sortant l'élevage de l'accord ; se dit libéral et réclame des clauses miroirs plutôt que des barrières. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "taxener": {
     "statut": "sourcee",
     "valeur": 1,
     "source": "https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-faire-baisser-le-prix-du-carburant/",
     "note": "Suspension pendant six mois de l'obligation CEE sur les carburants (« une baisse immédiate de 17 centimes par litre ») et baisse « flash » des surtaxes, en liant toute baisse durable des taxes à celle des dépenses publiques (relevé le 25/12/2026).",
     "date": "2026-12-25"
    },
    "sol": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-sur-l-immigration/",
     "note": "« Mettre fin à l'automaticité du droit du sol » (programme de Nouvelle Énergie).",
     "date": "2027-01-01"
    }
   },
   "miseAJour": "2027-01-01"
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
     "statut": "sourcee",
     "source": "https://parti-animaliste.fr/programme",
     "note": "Programme du Parti animaliste : « conditionner les aides publiques à l'agriculture à l'absence d'utilisation de pesticides », interdiction à moins d'un kilomètre des zones habitées. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "ric": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-animaliste.fr/programme",
     "note": "Programme du Parti animaliste : « instaurer le référendum d'initiative citoyenne – législatif et abrogatoire – (RIC) en toutes matières » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-animaliste.fr/programme",
     "note": "Programme du Parti animaliste : référendum local pour toute éolienne à moins de 5 km des habitations, droit d'opposition des maires. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "prixagri": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-animaliste.fr/programme",
     "note": "Programme du Parti animaliste : contrats de commande publique « à un prix plancher » pour les agriculteurs des filières végétales. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-animaliste.fr/programme",
     "note": "Programme du Parti animaliste : « TVA augmentée sur les produits alimentaires d'origine animale, ayant un important impact écologique » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "protec": {
     "valeur": 2,
     "statut": "deduite",
     "source": "https://parti-animaliste.fr/pour-une-agriculture-davenir",
     "note": "Programme européen du Parti animaliste : « préférence communautaire et un protectionnisme alimentaire », droits de douane revus « à la hausse », critique du Mercosur et du CETA. Programme antérieur à la candidature, position déduite.",
     "date": "2026-12-12"
    }
   },
   "miseAJour": "2026-12-13"
  },
  {
   "id": "mathieu",
   "nom": "Benoît Mathieu",
   "parti": "Sans parti",
   "resume": "Enseignant, candidature indépendante ; parcourt la France à vélo pour réunir les parrainages. Aucun programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "melenchon",
   "nom": "Jean-Luc Mélenchon",
   "parti": "La France insoumise, avec Les Écologistes",
   "site": "https://melenchon2027.fr/",
   "resume": "Candidat d'une coalition avec Les Écologistes, dont les adhérents ont approuvé l'accord à 67 % le 13 décembre 2026 (retrait de Marine Tondelier ; 95 circonscriptions réservées aux écologistes aux législatives), et soutenu par Génération·s et L'Après (17 décembre 2026). « L'Avenir en commun » : retraite à 60 ans avec 40 annuités, SMIC à 1 700 € net, ISF climatique et taxe Zucman. Assemblée constituante pour une VIe République, proportionnelle intégrale et RIC. Planification écologique et sortie du nucléaire. Sortie du commandement intégré de l'OTAN. Droit à l'aide à mourir. Accord de coalition : 100 % renouvelables en 2060, révision des traités européens, soutien à l'Ukraine, y compris militaire, tant que dure la guerre.",
   "positions": {
    "smic": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Augmenter immédiatement le SMIC à 1 700 euros net mensuel et les minima sociaux » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "indexsal": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2",
     "note": "Indexer les salaires sur l'inflation."
    },
    "temps": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Passer aux 32 heures dans les métiers pénibles ou de nuit et favoriser leur généralisation » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "licen": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Rétablir une assurance chômage protectrice » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "rsa": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Abroger la loi dite « France Travail » et l'obligation de réaliser 15 heures d'activité hebdomadaire » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "r62": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Abroger la réforme Macron […] puis abaisser l'âge de départ jusqu'à restaurer le droit à la retraite à 60 ans à taux plein pour 40 annuités » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capi": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Supprimer les avantages fiscaux de la retraite par capitalisation pour financer le système par répartition » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "depense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« La suspension pour tous des règles budgétaires des 3 % de déficit » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "fonct": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "impent": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "Remplacement de la CVAE « par un nouvel impôt sur les entreprises » ; suppression de la flat tax. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Rétablir et renforcer l'impôt de solidarité sur la fortune (ISF) » ; taxe Zucman de 2 % sur les centimillionnaires. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "succ": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Exonérer de droits de succession les héritages inférieurs à 150 000 euros », imposition renforcée au-delà. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nation": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Renationaliser les autoroutes en revenant sur les hausses de prix passées » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Rompre avec les accords internationaux qui augmentent la déforestation […] : Mercosur » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Geler les loyers le temps de déployer un encadrement des loyers partout sur le territoire » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Réguler l'installation des médecins » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/plans-thematiques/feminisme/",
     "note": "Plan thématique : « intégrer l'aide médicale d'État au régime général de Sécurité sociale, abroger les restrictions d'accès instaurées en 2026 » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "prefnat": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "regul": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Régulariser les travailleurs, étudiants, parents d'enfants scolarisés sans papiers » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Légaliser et encadrer par un monopole d'État la consommation, la production et la vente de cannabis » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "finvie": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Ajouter dans la Constitution le droit de mourir dans la dignité (y compris avec assistance) » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "surveil": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Interdire la reconnaissance faciale et les dispositifs de « technopolice » […] dans les espaces publics » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "frexit": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Avec nous, la France ne sortira ni de l'Union, ni de la zone euro » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "eurofed": {
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Accord de coalition : révision des traités, renforcement des pouvoirs du Parlement européen, sortie de l'unanimité en matière fiscale, budget européen à 2 % du PIB en 2035 et coopérations renforcées de défense, mais dérogations temporaires aux règles européennes et refus du pacte budgétaire (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "otan": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Se retirer immédiatement du commandement intégré de l'OTAN puis, par étapes, de l'organisation elle-même » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "ukraine": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Accord de coalition : « Tant que cette guerre d'agression ne s'arrêtera pas, la France continuera de soutenir l'Ukraine », y compris par « la livraison des armes », tout en agissant pour un cessez-le-feu et des négociations (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "defense": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Rejeter le tribut, exigé par les États-Unis, de 5 % du PIB consacré aux dépenses de défense » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nucle": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Arrêter le programme de nouveau nucléaire (EPR2) » et ne pas prolonger les centrales au-delà de 60 ans. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "enr": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/les-accords-de-coalition/",
     "note": "Accord de coalition LFI–Écologistes : « passage planifié au 100 % renouvelables en 2060, par le soutien aux filières de l'éolien, du solaire et des énergies marines » (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre2",
     "note": "Fin des niches sur le kérosène, taxe kilométrique."
    },
    "pesti": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Interdire immédiatement les plus dangereux (glyphosate, néonicotinoïdes) » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Élire l'Assemblée nationale au scrutin proportionnel » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capital": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "« Supprimer la flat tax et imposer les revenus du capital comme ceux du travail » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "college": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de l'opposition de LFI aux groupes de niveau du « choc des savoirs » ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de l'opposition constante de LFI aux peines planchers ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/",
     "note": "Position mixte : défend la non-application ciblée de règles européennes jugées contraires au progrès social (« refuser l'application » de plans de dérégulation), sans remettre en cause la CEDH. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3",
     "note": "Programme : « Rehausser le seuil de logements sociaux à 30 % dans les villes (loi […] dite « SRU ») […] et aggraver les sanctions contre les communes hors la loi » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "servnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2",
     "note": "Programme : « Mettre en place une conscription citoyenne de neuf mois », tournée vers la sécurité civile et l'adaptation au climat, avec formation militaire initiale et droit d'objection de conscience. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-25"
  },
  {
   "id": "mikolajczak",
   "nom": "Antoine Mikolajczak",
   "parti": "Équinoxe",
   "site": "https://parti-equinoxe.fr/",
   "resume": "Programme 2027 d'Équinoxe : taxe carbone redistribuée à 80 % aux ménages, proportionnelle avec ancrage territorial, vote blanc pris en compte, Sénat tiré au sort parmi les élus locaux, « pays » remplaçant départements et intercommunalités, prévention en santé et sécurité sociale de l'alimentation ; réforme des retraites du 17 décembre 2026 : comptes notionnels en répartition dès 2029, âge minimum de 63 ans et âge de référence suivant l'espérance de vie (64 puis 65 et 66 ans), fonds de réserve capitalisé collectif.",
   "positions": {
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Clauses de sauvegarde sanitaires, sociales et environnementales pour accéder au marché européen (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "taxener": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "Énergies fossiles taxées selon leurs émissions, mais « baisser l'accise sur l'électricité » de 18 €/MWh. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "taxeco": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Taxe carbone dont 80 % reviennent chaque mois aux ménages (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Fin des dérogations d'urgence, respect des avis de l'Anses et des interdictions européennes (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "propor": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Députés élus à la proportionnelle avec ancrage territorial (scrutin mixte) (relevé via votons-2027.fr, confirmé sur le site le 12/12/2026).",
     "date": "2026-12-12"
    },
    "chomage": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "« Plafonner les grandes allocations chômage » : allocation maximale ramenée de 8 000 à 5 600 € par mois (contre-budget 2027) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "« Impôt sur la fortune rétabli » ; 16,1 milliards d'effort demandés sur le patrimoine (contre-budget 2027) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "succ": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "« Taxer les grands héritages : +9,5 Mds d'euros », pacte Dutreil recentré (contre-budget 2027) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "15 milliards demandés aux grandes entreprises (exonérations réduites, crédit d'impôt recherche recentré), mais allègement de la C3S pour l'industrie. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "medecins": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "« Les installations de médecins libéraux sont conditionnées aux besoins prioritaires » de chaque territoire. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "ia": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "« Investir dans l'IA et le numérique : +0,7 Md d'euros » (calcul, recherche, IA dans les services publics) (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "Deux milliards prêtés à EDF « pour les EPR2 » et 0,3 milliard aux petits réacteurs modulaires. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "enr": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "Soutien au solaire et à l'éolien (0,8 milliard), aux côtés du nucléaire. (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "ame": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/contre-budget-2027/",
     "note": "Refus de reprendre les 0,2 milliard d'économies prévues par le Gouvernement « sur l'aide médicale de l'État » (site lu le 12/12/2026).",
     "date": "2026-12-12"
    },
    "capital": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/programme-2027/",
     "note": "Garde un taux forfaitaire mais le relève : « le prélèvement forfaitaire monte à 35% sur les dividendes exceptionnellement élevés » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne fédéraliste européenne d'Équinoxe ; pas de mesure explicite trouvée.",
     "date": "2026-12-13"
    },
    "servnat": {
     "valeur": 1,
     "statut": "deduite",
     "source": "https://parti-equinoxe.fr/europeennes-2024-programme-democratie/",
     "note": "Programme européen 2024 d'Équinoxe : « Créer un service civique européen généralisé pour tous les jeunes majeurs » de six mois ; non confirmé pour la présidentielle.",
     "date": "2026-12-17"
    },
    "r62": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/reforme-retraites/",
     "note": "Réforme « Chaque génération compte » (17/12/2026) : comptes notionnels à partir de 2029, âge minimum de 63 ans et âge de référence de 64 ans, porté à 65 ans en 2050 et 66 ans vers 2070 selon l'espérance de vie (relevé le 18/12/2026).",
     "date": "2026-12-17"
    },
    "capi": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://parti-equinoxe.fr/reforme-retraites/",
     "note": "Réforme « Chaque génération compte » (17/12/2026) : « nous restons dans un système par répartition », complété par un fonds de réserve capitalisé détenu collectivement, qui « ne transforme pas le système en régime par capitalisation » (relevé le 18/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-18"
  },
  {
   "id": "mlekuz",
   "nom": "Manolo Mlekuz",
   "parti": "Trajectoire",
   "resume": "Candidature recensée par Hémicycle et LCP ; aucun programme ni site de campagne trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
  },
  {
   "id": "petit",
   "nom": "Philippe Petit",
   "parti": "Union des démocrates et écologistes de Martinique (UDEM)",
   "resume": "Candidat de l'UDEM, à la recherche des 500 parrainages depuis 2023 selon la presse martiniquaise. Aucun site de campagne ni programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2027-01-01"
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
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/actualites/au-20-heures-de-tf1-edouard-philippe-defend-le-travail-la-responsabilite-et-l",
     "note": "Au 20 heures de TF1, il « juge illusoire de répondre aux difficultés sociales par une hausse du Smic, dans un contexte de croissance faible » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "indexsal": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "temps": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Permettre aux entreprises de fixer librement le temps de travail pour sortir des 35h » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Réduire à 12 mois maximum la durée d'indemnisation chômage pour les moins de 50 ans » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Porter progressivement l'âge de départ à 65 ans et la durée de cotisation à 45 ans » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Généraliser à tous les salariés la retraite par capitalisation collective » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "depense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Ramener le déficit de plus de 5 % à 2 % du PIB à la fin du quinquennat » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "fonct": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/actualites/franceinfo-edouard-philippe-ecole-justice-etat-sauvons-nos-services-publics",
     "note": "Sur franceinfo : « ne pas remplacer un tiers des 750 000 fonctionnaires qui partent à la retraite d'ici cinq ans » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "impent": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« 50 Md€ de baisses d'impôts de production contre 50 Md€ d'aides publiques improductives en moins » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Suspendre le regroupement familial pour la durée du quinquennat » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://www.edouardphilippe.fr/",
     "note": "« État d'urgence narco » « allant jusqu'à l'utilisation ciblée de la reconnaissance faciale » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Massifier nos armées pour garantir la sécurité et la puissance de la France », sans cible chiffrée relevée. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Lancement de 8 EPR supplémentaires en plus des 6 déjà prévus » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
    },
    "capital": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "Propose l'extension du taux forfaitaire : « Mise en place du prélèvement forfaitaire unique sur les revenus de la location longue durée » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/",
     "note": "« Mettre en place des peines planchers pour les infractions les plus graves » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/actualites/a-barcelone-edouard-philippe-defend-une-europe-plus-forte-pour-proteger-les-francais",
     "note": "Pour lui, refuser d'appliquer la partie du droit européen qui gêne, c'est « casser le contrat qui nous lie à nos partenaires européens » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "servnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/programme/defense",
     "note": "Programme : « Rétablissement du service national obligatoire et universel » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "college": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.edouardphilippe.fr/questions-reponses/ecoles",
     "note": "Questions-réponses : « Pas des groupes de niveau : des réponses sur mesure » ; « Le collège commun doit rester : mêmes programmes, même socle pour tous », avec plus d'autonomie pour les établissements. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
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
    "college": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "« Il faut rompre avec le dogme du collège unique, qui nivelle par le bas, pour proposer dès 14 ans des parcours différenciés » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "« Il convient donc de réinstaurer les peines planchers et de généraliser les sanctions dès la première infraction » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/projetpourlafrance/",
     "note": "« Quitter la CEDH (Cour européenne des droits de l'Homme) » et l'Union européenne. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/wp-content/uploads/2026/09/Projet-pour-la-France-2026-v2.pdf",
     "note": "Projet pour la France : moindre taxation des petits héritages. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "regroup": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://les-patriotes.fr/wp-content/uploads/2026/09/Projet-pour-la-France-2026-v2.pdf",
     "note": "Projet pour la France : le regroupement familial est à « remettre en cause » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    }
   },
   "miseAJour": "2026-12-12"
  },
  {
   "id": "platret",
   "nom": "Gilles Platret",
   "parti": "Divers droite (ex-Les Républicains)",
   "resume": "Maire de Chalon-sur-Saône, ancien vice-président des Républicains, candidat déclaré le 8 octobre 2026. Ligne très ferme sur l'immigration, l'islamisme et la sécurité : rétablissement des frontières, titres de séjour beaucoup plus restrictifs, fin des 35 heures, dette publique ramenée sous 100 % du PIB. Pas de site ni de programme détaillé trouvés : positions relevées dans la presse.",
   "miseAJour": "2027-01-01",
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
    },
    "college": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/cahier/probleme/3",
     "note": "« Supprimer le collège unique » ; « groupes de niveau dans toutes les matières » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet",
     "note": "« Des peines planchers de prison ferme, courtes, immédiates et incompressibles seront instaurées dès la première condamnation » pour certaines violences. (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/discours/premier-meeting",
     "note": "Premier meeting (12/12/2026) : « je relancerai notre programme nucléaire, notamment les recherches sur les réacteurs de quatrième génération » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "isf": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/discours/premier-meeting",
     "note": "Premier meeting : « réformer la fiscalité des très hauts patrimoines et des héritages de plusieurs millions d'euros, en préservant les actifs industriels et productifs » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "succ": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/discours/premier-meeting",
     "note": "Premier meeting : réformer la fiscalité « des héritages de plusieurs millions d'euros » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "depense": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.npolony.fr/projet/mesures/programme-mesures.pdf",
     "note": "« 15 mesures » (décembre 2026) : déficit sous 3 % du PIB d'ici 2032 « sans sacrifier les investissements stratégiques » ; au meeting, elle rejette « la réduction du périmètre de l'État » comme principal instrument du redressement. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« « Travaillez moins et vous vivrez mieux » : telle est la fausse promesse faite aux Français » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "licen": {
     "valeur": -2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "chomage": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« Réformer l'assurance chômage, en resserrant les conditions d'indemnisation » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "rsa": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "Allocation unique complétée de 250 € par mois pour qui justifie « d'au moins quinze heures d'activité hebdomadaires » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "r62": {
     "valeur": -2,
     "statut": "sourcee",
     "note": "Relevé lors de la recherche de décembre 2026 (site de campagne et presse), voir SYNTHESE.md."
    },
    "capi": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« Créer un étage de retraite par capitalisation pour tous » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://republicains.fr/nos-propositions/",
     "note": "Impôts de production : « quatre impôts seront ainsi prioritairement supprimés ou recentrés » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« Nous supprimerons l'encadrement des loyers » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« Pilotage rigoureux de la construction des nouveaux EPR2 », réacteurs existants exploités jusqu'à 80 ans. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "« Nous autoriserons de nouveau l'usage de certains néonicotinoïdes, dont l'acétamipride » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
    },
    "prefnat": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "Aides sociales : les étrangers « devront justifier de cinq années de résidence en France et d'exercice d'une activité professionnelle » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capital": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://republicains.fr/nos-propositions/",
     "note": "Programme LR : « nous ouvrirons sur option l'accès au prélèvement forfaitaire unique à 30 % » à d'autres revenus. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "college": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/theme/education",
     "note": "« Tourner la page du collège unique » ; « instaurer un examen d'entrée en sixième qui déterminera l'affectation du collégien dans des groupes de niveau » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/",
     "note": "« si aujourd'hui les peines minimales existent, leur application dépend du juge. Je veux qu'elles soient désormais obligatoires » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/",
     "note": "Veut « créer un bouclier constitutionnel afin de protéger nos lois contre les interprétations abusives des juridictions européennes et internationales » ; site de campagne : « Écarter le droit européen lorsqu'il excède ses compétences » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.avecretailleau.fr/projet/mesure/construire-des-logements-sociaux-selon-les-besoins-locaux",
     "note": "Projet, mesure 70 : « Mettre fin au quotas SRU, construire des logements sociaux selon les besoins locaux » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-17"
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
   "id": "rohou",
   "nom": "Erwan Rohou",
   "parti": "Mouvement écologiste indépendant",
   "resume": "Trésorier du MEI, présenté le 11 septembre 2026 à Strasbourg avec un programme en dix points (écologie et principes démocratiques), non consultable à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2026-12-13"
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
     "source": "https://www.fabienroussel2027.fr/pages/7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois",
     "note": "Proposition : « Porter le SMIC à 2 200 € brut, contre 1 867 € depuis le 1er juin 2026 » (relevé le 18/12/2026).",
     "date": "2026-12-18"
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
     "source": "https://www.fabienroussel2027.fr/pages/6PvrviL8flP14wf1fPJglI/retraite-a-60-ans",
     "note": "Proposition : abrogation totale de la réforme de 2023 et « retour de la retraite à 60 ans à taux plein » (relevé le 18/12/2026).",
     "date": "2026-12-18"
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
     "source": "https://www.fabienroussel2027.fr/",
     "note": "Site de campagne : « Recrutement de 100 000 personnels de santé », « Recrutement de 90 000 enseignantes et enseignants » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://www.pcf.fr/petitions",
     "note": "Pétition du PCF « pour la nationalisation d'ArcelorMittal » (« Nationalisons ArcelorMittal France ! ») (site lu le 12/12/2026).",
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
     "statut": "sourcee",
     "source": "https://www.pcf.fr/posts/3v1jicCg3A14YMw6IKBXbN/agriculture-une-loi-qui-ne-repond-ni-a-l-urgence-du-revenu-ni-a-celle-de-la-souverainete-alimentaire",
     "note": "PCF (parti du candidat) : « Le PCF propose des prix planchers couvrant les coûts de production, l'encadrement des marges » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "loyers": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/",
     "note": "Site de campagne : « Pour les locataires, Fabien Roussel souhaite encadrer les loyers dans les zones tendues » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/",
     "note": "Site de campagne : « Sortie de l'OTAN et arrêt de l'alignement sur les Etats-Unis » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "defense": {
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/1Ni5oujyvBwkMrkTRjSRVv/gel-des-budgets-militaires",
     "note": "Proposition : face à l'objectif OTAN de 5 % du PIB, « Fabien Roussel propose de geler les budgets militaires » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050",
     "note": "Proposition : « construction de 20 EPR2 et de 12 petits réacteurs d'ici 2050 » dans un pôle public de l'énergie (relevé le 18/12/2026).",
     "date": "2026-12-18"
    },
    "enr": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050",
     "note": "Proposition : doubler la production d'électricité décarbonée d'ici 2050 « en s'appuyant autant sur les énergies renouvelables que sur le nucléaire » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
    },
    "capital": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne constante du PCF, qui demande d'imposer les revenus du capital au même barème que ceux du travail ; pas de source 2027 trouvée.",
     "date": "2026-12-13"
    },
    "college": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de l'opposition du PCF aux groupes de niveau ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": -1,
     "statut": "deduite",
     "note": "Déduit de l'opposition du PCF aux peines planchers ; pas de mesure 2027 explicite trouvée.",
     "date": "2026-12-13"
    },
    "sru": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions",
     "note": "Propositions : 200 000 logements sociaux par an et une « loi SRU 2 » pour mieux répartir les logements sociaux sur le territoire. (relevé le 17/12/2026).",
     "date": "2026-12-17"
    }
   },
   "miseAJour": "2026-12-18"
  },
  {
   "id": "tinland",
   "nom": "Serge Tinland",
   "parti": "Sans parti",
   "resume": "Candidature recensée par Hémicycle. Aucun site de campagne ni programme trouvé à la date du relevé : aucune position n'est renseignée.",
   "positions": {},
   "miseAJour": "2027-01-01"
  },
  {
   "id": "villepin",
   "nom": "Dominique de Villepin",
   "parti": "La France humaniste",
   "site": "https://villepin.fr/",
   "resume": "« Réussir à nouveau » (258 propositions) : retraite à points sans âge légal à trois étages, dont une capitalisation publique, avec référendum en 2028. « Big bang » fiscal (neuf impôts au lieu de plus de 400), retour de l'ISF mais pas de taxe Zucman, successions en ligne directe exonérées jusqu'à 1 M€. Pilier européen dans l'OTAN, défense à 3,5 % du PIB, « Buy European Act », soutien à l'Ukraine. Poursuite des EPR2. Autoroutes rendues à l'État, référendums réguliers. Fiscalité du capital alignée sur celle du travail, usage des phytosanitaires réduit de moitié d'ici 2030, prix des carburants encadré.",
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
     "source": "https://lafrancehumaniste.fr/questions-frequentes.html",
     "note": "« Abroger l'âge légal de départ à 64 ans pour instaurer une retraite par points qui laisse à chacun le choix de son âge de départ » : ni maintien à 64 ans, ni retour à 62 ans.",
     "date": "2027-01-01"
    },
    "capi": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Retraite « par capitalisation publique à rendement fixe dans le cadre du Fonds France », 15 milliards par an. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "depense": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Une trajectoire réaliste pour passer sous les 3 % de déficits en 2031 » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "fonct": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "Stabiliser strictement le nombre de fonctionnaires, réindexer le point d'indice (texte relevé via votons-2027.fr).",
     "date": "2026-12-12"
    },
    "impent": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Supprimer les impôts de production […] et les intégrer dans l'impôt sur les sociétés » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "isf": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Rétablissant l'Impôt sur la Fortune, suivant un barème proche de celui de 2016 » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "succ": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Exonérant jusqu'à un million d'euros les successions en ligne directe » puis forte progressivité (50 à 60 %) (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nation": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Nationaliser les autoroutes. Reprendre en régie directe les autoroutes à la fin des concessions » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "protec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-europe.html",
     "note": "« Buy European Act » orientant la commande publique selon des critères de souveraineté et de durabilité.",
     "date": "2027-01-01"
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
     "valeur": -2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Réformer l'Organisation du Traité de l'Atlantique Nord pour y inscrire un pilier de défense européen » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "ukraine": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Une pérennisation de l'effort de soutien financier et de défense à l'Ukraine » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "defense": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Préparer la LPM 2031-2036 visant les 3,5 % du PIB consacrés à la défense » (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "nucle": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Il faudra poursuivre le programme des six EPR2 » avant d'envisager les tranches suivantes. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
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
    "smic": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
     "note": "« Plus de 100 euros » nets de plus par mois au salaire minimum, à terme. (citation relevée via hemicycle-france.fr, 13/12/2026).",
     "date": "2026-12-13"
    },
    "capital": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/questions-frequentes.html",
     "note": "« L'alignement de la fiscalité du capital sur celle du travail ».",
     "date": "2027-01-01"
    },
    "taxener": {
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-ecologie.html",
     "note": "Accises sur les carburants ajustées à la baisse ou à la hausse pour tenir le litre entre 1,75 et 2,50 euros ; suppression de contributions sur l'électricité : position médiane.",
     "date": "2027-01-01"
    },
    "marchelec": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-ecologie.html",
     "note": "Contrats pour différence : 95 % de la facture à « des prix proches du coût de production du parc électrique français […] au lieu de dépendre des prix du marché européen », sans sortie annoncée du marché.",
     "date": "2027-01-01"
    },
    "pesti": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-ecologie.html",
     "note": "« Réduire de moitié l'usage des phytosanitaires d'ici 2030 ».",
     "date": "2027-01-01"
    },
    "prixagri": {
     "valeur": 1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-ecologie.html",
     "note": "Contrats de long terme par filière, réunis par l'État, « fixant volumes et prix en tenant compte des coûts de production ».",
     "date": "2027-01-01"
    },
    "ia": {
     "valeur": 0,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-numerique.html",
     "note": "Consortium européen pour développer l'IA, mais autorité de sûreté et CSG étendue aux tokens consommés par les entreprises : position médiane.",
     "date": "2027-01-01"
    },
    "parcoursup": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-education.html",
     "note": "Plateforme Parcoursup conservée, « recalibrée en instrument d'aide à la décision à disposition des conseillers d'orientation ».",
     "date": "2027-01-01"
    },
    "medecins": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/questions-frequentes.html",
     "note": "Maisons de santé, équipes mobiles et bourses pour les étudiants qui s'engagent à exercer dans les déserts médicaux : incitation, sans régulation de l'installation annoncée.",
     "date": "2027-01-01"
    },
    "mineurs": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-securite.html",
     "note": "15 000 places en structures éducatives fermées sous tutelle Justice-Éducation nationale, « réponse adaptée aux primo-délinquants ».",
     "date": "2027-01-01"
    },
    "servnat": {
     "valeur": -1,
     "statut": "sourcee",
     "source": "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/theme-securite.html",
     "note": "Service militaire volontaire porté de 1 600 à 5 000 places et réserve citoyenne nationale de volontaires.",
     "date": "2027-01-01"
    }
   },
   "miseAJour": "2027-01-01"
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
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "« Dépenser moins pour taxer moins ».",
     "date": "2027-01-01"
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
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "Fin des droits de succession et de l'impôt sur la fortune.",
     "date": "2027-01-01"
    },
    "succ": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "Priorités : « la fin des droits de succession et de l'impôt sur la fortune » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "Priorités : « 40 centimes de baisse de taxes sur les carburants » (relevé le 17/12/2026).",
     "date": "2026-12-17"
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
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "« Arrêter l'immigration légale et illégale ».",
     "date": "2027-01-01"
    },
    "sol": {
     "valeur": 2,
     "statut": "deduite",
     "note": "Déduit de la ligne du parti, de votes ou d'un programme antérieur : pas de source 2027 trouvée."
    },
    "ame": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "Priorités : « Supprimer l'AME qui soigne les clandestins avec votre argent » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "prefnat": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "Priorités : « Réserver les aides sociales non-contributives, les allocations familiales et le logement social aux Français » (relevé le 17/12/2026).",
     "date": "2026-12-17"
    },
    "regul": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/priorites",
     "note": "« Remigrer les étrangers en situation irrégulière ».",
     "date": "2027-01-01"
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
    "college": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/",
     "note": "« fin du collège unique, examens exigeants à chaque cycle » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "planchers": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://www.ericzemmour.fr/",
     "note": "« Peines plancher et loi anti-casseurs » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    },
    "cedh": {
     "valeur": 2,
     "statut": "sourcee",
     "source": "https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf",
     "note": "Programme Reconquête (européennes 2024) : « Modifier l'article 55 de notre Constitution pour sanctuariser la primauté du droit national sur le droit européen » et « quitter la CEDH » (site lu le 13/12/2026).",
     "date": "2026-12-13"
    }
   },
   "miseAJour": "2027-01-01"
  }
 ]
};
