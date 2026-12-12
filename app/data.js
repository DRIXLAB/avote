/*
 * Données du questionnaire « A voté » — présidentielle 2027.
 *
 * Échelle des positions : 2 = proposition « b » de la question, 1 = plutôt b,
 * 0 = entre les deux, -1 = plutôt a, -2 = proposition « a ».
 * Une question absente de `pos` signifie « position inconnue » : elle n'entre pas dans le calcul.
 * Les clés listées dans `deduit` sont des positions déduites de la ligne du parti ou de
 * prises de position antérieures, et non d'une source 2027 trouvée lors de la recherche.
 *
 * Recherche effectuée le 12 décembre 2026 à partir de recherches web (sites de campagne,
 * presse, comparateurs). Les programmes évoluent : voir SYNTHESE.md pour le détail et les sources.
 */
window.AVOTE_DATA = {
  miseAJour: "12 décembre 2026",

  themes: [
    { id: "travail", nom: "Travail et retraites", icone: "travail" },
    { id: "economie", nom: "Économie et finances publiques", icone: "economie" },
    { id: "immigration", nom: "Immigration", icone: "immigration" },
    { id: "societe", nom: "Société et justice", icone: "societe" },
    { id: "monde", nom: "Europe et monde", icone: "monde" },
    { id: "environnement", nom: "Environnement et énergie", icone: "environnement" },
    { id: "democratie", nom: "Démocratie et institutions", icone: "democratie" }
  ],

  /*
   * Chaque question oppose deux propositions formulées de la même façon, chacune avec sa
   * justification. `b` correspond à la valeur +2 des positions des candidats, `a` à −2.
   * L'interface tire au sort, pour chaque personne, le côté où s'affiche chaque proposition.
   */
  questions: [
    { id: "smic", theme: "travail", titre: "Salaire minimum",
      a: "Le SMIC devrait continuer d'évoluer au rythme actuel, pour préserver l'emploi.",
      b: "Le SMIC devrait être nettement augmenté, pour améliorer le pouvoir d'achat." },
    { id: "temps", theme: "travail", titre: "Durée du travail",
      a: "La durée du travail devrait rester la même ou augmenter, pour produire davantage.",
      b: "La durée du travail devrait baisser sans perte de salaire, pour mieux partager l'emploi." },
    { id: "licen", theme: "travail", titre: "Licenciements",
      a: "Les entreprises devraient pouvoir licencier dans le cadre du droit actuel, pour s'adapter.",
      b: "Les licenciements devraient être interdits dans les entreprises qui font des bénéfices, pour protéger l'emploi." },
    { id: "r62", theme: "travail", titre: "Âge de départ à la retraite",
      aide: "Il est fixé à 64 ans depuis la réforme de 2023.",
      a: "L'âge de départ devrait rester à 64 ans ou être reculé, pour équilibrer le système.",
      b: "L'âge de départ devrait revenir à 62 ans ou moins, pour partir plus tôt." },
    { id: "capi", theme: "travail", titre: "Financement des retraites",
      a: "Les retraites devraient rester financées par les cotisations des actifs (répartition).",
      b: "Une part de chaque retraite devrait être obligatoirement épargnée et placée (capitalisation)." },

    { id: "depense", theme: "economie", titre: "Dépenses publiques",
      a: "L'État devrait maintenir ou augmenter ses dépenses, pour financer les services publics.",
      b: "L'État devrait réduire fortement ses dépenses, pour diminuer la dette." },
    { id: "fonct", theme: "economie", titre: "Agents publics",
      a: "Le nombre d'agents publics devrait être maintenu ou augmenté, pour renforcer les services.",
      b: "Le nombre d'agents publics devrait diminuer, pour alléger les dépenses." },
    { id: "impent", theme: "economie", titre: "Impôts des entreprises",
      a: "Les impôts et cotisations des entreprises devraient être maintenus, pour financer l'action publique.",
      b: "Les impôts et cotisations des entreprises devraient baisser fortement, pour soutenir l'activité." },
    { id: "isf", theme: "economie", titre: "Imposition du patrimoine",
      a: "La fiscalité du patrimoine devrait être maintenue ou allégée, pour encourager l'investissement.",
      b: "Les patrimoines les plus élevés devraient être davantage imposés, pour réduire les inégalités." },
    { id: "succ", theme: "economie", titre: "Héritage",
      a: "Les droits de succession devraient être maintenus, voire augmentés sur les plus gros héritages.",
      b: "Les droits de succession devraient être allégés, notamment entre parents et enfants." },
    { id: "nation", theme: "economie", titre: "Secteurs stratégiques",
      a: "Des secteurs comme l'énergie, les autoroutes ou les banques peuvent être gérés par le privé, sous contrôle de l'État.",
      b: "L'État devrait reprendre le contrôle direct de secteurs comme l'énergie, les autoroutes ou les banques." },
    { id: "protec", theme: "economie", titre: "Commerce international",
      a: "La France devrait continuer à commercer librement et à signer des accords de libre-échange.",
      b: "La France devrait protéger davantage sa production : droits de douane, refus de nouveaux accords." },

    { id: "immig", theme: "immigration", titre: "Niveau d'immigration",
      a: "L'immigration légale devrait rester à son niveau actuel, ou être facilitée là où l'économie en a besoin.",
      b: "L'immigration légale devrait être fortement réduite." },
    { id: "sol", theme: "immigration", titre: "Accès à la nationalité",
      aide: "Aujourd'hui, un enfant né en France de parents étrangers peut devenir français à sa majorité, sous conditions de résidence.",
      a: "Être né et avoir grandi en France devrait continuer de permettre de devenir français.",
      b: "Être né en France ne devrait plus suffire pour devenir français (fin du droit du sol)." },
    { id: "ame", theme: "immigration", titre: "Soins des étrangers sans titre de séjour",
      aide: "L'Aide médicale d'État prend en charge les soins des étrangers en situation irrégulière.",
      a: "L'Aide médicale d'État devrait être maintenue.",
      b: "L'Aide médicale d'État devrait être supprimée ou limitée aux urgences." },
    { id: "prefnat", theme: "immigration", titre: "Logement social et aides",
      a: "Les étrangers en situation régulière devraient avoir les mêmes droits que les Français.",
      b: "Les Français devraient être prioritaires sur les étrangers." },
    { id: "refimm", theme: "immigration", titre: "Décider de la politique migratoire",
      a: "Elle devrait être décidée par le Parlement et le gouvernement, comme les autres politiques.",
      b: "Elle devrait être soumise directement aux citoyens par référendum." },

    { id: "prisons", theme: "societe", titre: "Réponse aux délits et aux crimes",
      a: "La priorité devrait aller à la prévention, à la réinsertion et aux peines alternatives.",
      b: "La priorité devrait aller à des peines plus sévères et à davantage de places de prison." },
    { id: "cannabis", theme: "societe", titre: "Cannabis",
      a: "Le cannabis devrait rester interdit.",
      b: "Le cannabis devrait être légalisé, avec une vente encadrée par l'État." },
    { id: "finvie", theme: "societe", titre: "Fin de vie",
      a: "La loi ne devrait pas autoriser l'aide active à mourir ; la priorité doit aller aux soins palliatifs.",
      b: "Un malade en fin de vie devrait pouvoir demander une aide active à mourir, sous conditions strictes." },

    { id: "frexit", theme: "monde", titre: "Union européenne",
      a: "La France devrait rester membre de l'Union européenne.",
      b: "La France devrait quitter l'Union européenne, ou consulter les Français sur une sortie." },
    { id: "eurofed", theme: "monde", titre: "Avenir de l'Europe",
      a: "Les États devraient garder la main et l'Union européenne avoir moins de pouvoirs.",
      b: "L'Union européenne devrait être plus intégrée : défense commune, emprunt commun, décisions à la majorité." },
    { id: "otan", theme: "monde", titre: "OTAN",
      a: "La France devrait rester pleinement membre de l'OTAN.",
      b: "La France devrait quitter l'OTAN, ou au moins son commandement militaire intégré." },
    { id: "ukraine", theme: "monde", titre: "Guerre en Ukraine",
      a: "La France devrait réduire son aide militaire et pousser avant tout à une négociation.",
      b: "La France devrait maintenir ou renforcer son aide militaire à l'Ukraine." },
    { id: "defense", theme: "monde", titre: "Budget des armées",
      a: "Le budget des armées devrait rester proche de son niveau actuel.",
      b: "Le budget des armées devrait atteindre 3 % de la richesse nationale ou plus." },

    { id: "nucle", theme: "environnement", titre: "Nucléaire",
      a: "La France devrait réduire progressivement la part du nucléaire.",
      b: "La France devrait construire de nouveaux réacteurs nucléaires." },
    { id: "enr", theme: "environnement", titre: "Éolien et solaire",
      a: "L'éolien et le solaire devraient être limités, en raison de leur coût et de leur impact sur les paysages.",
      b: "L'éolien et le solaire devraient être développés massivement." },
    { id: "taxeco", theme: "environnement", titre: "Fiscalité écologique",
      a: "Les taxes sur les activités polluantes ne devraient pas augmenter, pour préserver le pouvoir d'achat.",
      b: "Les activités les plus polluantes devraient être davantage taxées, pour réduire les émissions." },
    { id: "pesti", theme: "environnement", titre: "Pesticides",
      a: "Les pesticides autorisés devraient le rester tant qu'il n'existe pas d'alternative pour les agriculteurs.",
      b: "Le glyphosate devrait être interdit et l'agriculture sortir des pesticides de synthèse." },

    { id: "vierep", theme: "democratie", titre: "Constitution",
      a: "La Constitution actuelle devrait être conservée, quitte à la modifier sur certains points.",
      b: "Une nouvelle Constitution devrait être rédigée." },
    { id: "ric", theme: "democratie", titre: "Référendum",
      a: "Les référendums devraient rester à l'initiative du président ou des parlementaires, comme aujourd'hui.",
      b: "Les citoyens devraient pouvoir déclencher eux-mêmes un référendum, par pétition." },
    { id: "propor", theme: "democratie", titre: "Élection des députés",
      a: "Les députés devraient rester élus au scrutin majoritaire, un par circonscription.",
      b: "Les députés devraient être élus à la proportionnelle, au moins en partie." }
  ],
  candidats: [
    {
      id: "lepen", nom: "Marine Le Pen", parti: "Rassemblement national",
      site: "https://marinelepen.com/",
      resume: "Priorité nationale inscrite dans la Constitution, référendum sur l'immigration et quotas votés par le Parlement, fin du droit du sol. Retraite modulée entre 60 et 62 ans. Plus de nucléaire et moratoire sur les renouvelables. Contribution nette au budget européen plafonnée. Coupure de l'aide financière à l'Ukraine, maintien d'une aide matérielle et maintien dans l'OTAN.",
      pos: { r62: 2, capi: 1, smic: -1, licen: -1, temps: -2, isf: 0, depense: 0, impent: 1, succ: 1, fonct: 0,
             immig: 2, sol: 2, refimm: 2, ame: 2, prefnat: 2, prisons: 2,
             frexit: -1, eurofed: -2, otan: -1, ukraine: -1, defense: 1, protec: 2,
             nucle: 2, enr: -2, taxeco: -2, pesti: -1,
             vierep: -1, ric: 2, propor: 1, finvie: -1, cannabis: -2, nation: 1 },
      deduit: ["smic", "licen", "temps", "depense", "impent", "succ", "fonct", "ame", "prisons", "frexit", "eurofed", "defense", "protec", "taxeco", "pesti", "vierep", "finvie", "cannabis", "nation"]
    },
    {
      id: "melenchon", nom: "Jean-Luc Mélenchon", parti: "La France insoumise",
      site: "https://melenchon2027.fr/",
      resume: "« L'Avenir en commun » : retraite à 60 ans avec 40 annuités, SMIC à 1 700 € net, ISF climatique et taxe Zucman. Assemblée constituante pour une VIe République, proportionnelle intégrale et RIC. Planification écologique et sortie du nucléaire. Sortie du commandement intégré de l'OTAN. Droit à l'aide à mourir.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 2, temps: 2, isf: 2, depense: -2, impent: -2, succ: -2, fonct: -2,
             immig: -2, sol: -2, refimm: -2, ame: -2, prefnat: -2, prisons: -1,
             frexit: -1, eurofed: -1, otan: 2, ukraine: 0, defense: 0, protec: 2,
             nucle: -2, enr: 2, taxeco: 2, pesti: 2,
             vierep: 2, ric: 2, propor: 2, finvie: 2, cannabis: 2, nation: 2 },
      deduit: ["capi", "licen", "temps", "depense", "impent", "succ", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "prisons", "frexit", "eurofed", "defense", "protec", "enr", "taxeco", "pesti", "cannabis", "nation"]
    },
    {
      id: "philippe", nom: "Édouard Philippe", parti: "Horizons",
      site: "https://www.edouardphilippe.fr/",
      resume: "« Croire en nous » : retraite à 65 ans et 45 annuités, environ 150 Md€ d'économies, règle d'or budgétaire, 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides en moins. Quotas d'immigration de travail et retour à environ 200 000 titres de séjour par an. Europe « combative », maintien dans l'OTAN, soutien militaire à l'Ukraine, relance du nucléaire. Contre la légalisation du cannabis et contre le RIC.",
      pos: { r62: -2, capi: 1, smic: -2, licen: -2, temps: -2, isf: -2, depense: 2, impent: 2, succ: 1, fonct: 1,
             immig: 1, sol: -1, refimm: 0, prefnat: -2, prisons: 1,
             frexit: -2, eurofed: 1, otan: -2, ukraine: 2, defense: 2, protec: -1,
             nucle: 2, enr: 0, taxeco: -1, pesti: -1,
             vierep: -2, ric: -2, propor: -2, cannabis: -2, nation: -2 },
      deduit: ["capi", "smic", "licen", "temps", "isf", "succ", "fonct", "sol", "refimm", "prefnat", "prisons", "frexit", "protec", "enr", "taxeco", "pesti", "vierep", "nation"]
    },
    {
      id: "attal", nom: "Gabriel Attal", parti: "Renaissance",
      site: "https://attalpresident.fr/",
      resume: "Quatre priorités : école, travail et salaires, maîtrise des frontières, intelligence artificielle. Déficit sous 3 %, pas de hausse d'impôts, 100 000 postes publics en moins. « Constitution du travail », 13e mois pour les classes moyennes. Immigration de travail à points et quotas annuels. Europe plus intégrée entre États volontaires, soutien militaire à l'Ukraine, relance du nucléaire. Journée référendaire annuelle.",
      pos: { r62: -2, capi: 1, smic: -1, licen: -2, temps: -2, isf: -2, depense: 1, impent: 1, succ: 0, fonct: 2,
             immig: 1, sol: -1, refimm: 0, ame: 0, prefnat: -2, prisons: 1,
             frexit: -2, eurofed: 2, otan: -2, ukraine: 2, defense: 1, protec: 0,
             nucle: 2, enr: 1, taxeco: 0, pesti: -1,
             vierep: -2, ric: -2, finvie: 1, cannabis: -2, nation: -2 },
      deduit: ["r62", "capi", "smic", "licen", "temps", "impent", "succ", "sol", "refimm", "ame", "prefnat", "prisons", "frexit", "otan", "defense", "enr", "taxeco", "pesti", "vierep", "finvie", "cannabis", "nation"]
    },
    {
      id: "retailleau", nom: "Bruno Retailleau", parti: "Les Républicains",
      site: "https://www.avecretailleau.fr/",
      resume: "Référendum sur l'immigration après révision constitutionnelle, suppression du droit du sol, réforme de l'AME, regroupement familial durci. Près de 200 Md€ d'économies en cinq ans, suppression des impôts de production, baisse des droits de succession. Retraite : part de capitalisation, pas de retour en arrière sur l'âge (les sources divergent sur 63, 64 ou 65 ans). Nucléaire prolongé jusqu'à 80 ans, fin des subventions aux renouvelables. Contre la proportionnelle et la taxe Zucman.",
      pos: { r62: -2, capi: 2, smic: -1, licen: -2, temps: -2, isf: -2, depense: 2, impent: 2, succ: 2, fonct: 2,
             immig: 2, sol: 2, refimm: 2, ame: 1, prisons: 2,
             frexit: -2, eurofed: -1, otan: -2, ukraine: 2, defense: 1, protec: 1,
             nucle: 2, enr: -2, taxeco: -2, pesti: -2,
             vierep: -2, ric: -1, propor: -2, finvie: -2, cannabis: -2, nation: -2 },
      deduit: ["smic", "licen", "temps", "fonct", "prisons", "frexit", "eurofed", "defense", "protec", "taxeco", "pesti", "vierep", "finvie", "cannabis", "nation"]
    },
    {
      id: "ruffin", nom: "François Ruffin", parti: "Debout !",
      site: "https://nouspresident.fr/",
      resume: "Programme en « cahiers » : statut des travailleurs essentiels, séparation de l'argent et de l'État, logement. Retour de la retraite à 60 ans, SMIC à 1 600–1 700 € net, taxe Zucman et taxation des grandes successions. 200 000 logements abordables par an. « Travaillisme écologique », sortie progressive du nucléaire soumise à référendum. Souverainisme de gauche, sans sortie de l'UE ni de l'euro.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 1, temps: 1, isf: 2, depense: -2, impent: -2, succ: -2, fonct: -2,
             immig: 0, sol: -2, refimm: -2, ame: -2, prefnat: -2,
             frexit: -1, eurofed: -1, protec: 2,
             nucle: -1, enr: 2, taxeco: 1, pesti: 2,
             vierep: 1, ric: 2, propor: 2, nation: 2 },
      deduit: ["capi", "licen", "temps", "depense", "impent", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "enr", "taxeco", "pesti", "vierep", "propor", "nation"]
    },
    {
      id: "roussel", nom: "Fabien Roussel", parti: "Parti communiste français",
      site: "https://www.fabienroussel2027.fr/",
      resume: "SMIC à 2 200 € brut, salaires et retraites indexés sur l'inflation, retour de la retraite à 60 ans, ISF renforcé. Relance du nucléaire public (EPR2 et petits réacteurs). Programme 2027 encore en construction.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 1, temps: 1, isf: 2, depense: -2, impent: -1, succ: -1, fonct: -2,
             sol: -2, refimm: -2, ame: -2, prefnat: -2,
             frexit: -1, eurofed: -1, otan: 2, protec: 2,
             nucle: 2, enr: 1, taxeco: 1, pesti: 1,
             vierep: 1, ric: 2, propor: 2, cannabis: -1, nation: 2 },
      deduit: ["capi", "licen", "temps", "depense", "impent", "succ", "fonct", "sol", "refimm", "ame", "prefnat", "frexit", "eurofed", "otan", "protec", "enr", "taxeco", "pesti", "vierep", "propor", "cannabis", "nation"]
    },
    {
      id: "dupontaignan", nom: "Nicolas Dupont-Aignan", parti: "Debout la France",
      site: "https://www.dupontaignan.fr/",
      resume: "Baisse des prix de l'énergie (carburant −20 %, gaz −50 %), fonds de relocalisation de 4 Md€ par an, SMIC à 1 600 € net par baisse des cotisations salariales. RIC, réduction du nombre de parlementaires, suppression des régions. 10 000 policiers et 40 000 places de prison en plus. Fin du droit du sol par référendum, AME remplacée. Référendum sur l'appartenance à l'UE, paix négociée en Ukraine et refus de la financer. Contre l'aide à mourir.",
      pos: { r62: 1, smic: 1, licen: -1, temps: -1, depense: 0, impent: 1, succ: 1,
             immig: 2, sol: 2, refimm: 2, ame: 2, prefnat: 2, prisons: 2,
             frexit: 1, eurofed: -2, otan: 1, ukraine: -2, defense: 1, protec: 2,
             nucle: 2, enr: -2, taxeco: -2, pesti: -1,
             ric: 2, propor: 1, finvie: -2, nation: 1 },
      deduit: ["r62", "licen", "temps", "depense", "succ", "refimm", "prefnat", "eurofed", "otan", "defense", "nucle", "enr", "taxeco", "pesti", "propor", "nation"]
    },
    {
      id: "lalanne", nom: "Francis Lalanne (avec Dieudonné)", parti: "France Libre",
      site: "https://dieudolalanne2027.com/",
      resume: "Souveraineté nationale, Frexit, sortie de l'OTAN, référendum d'initiative citoyenne et démocratie plus directe, réforme de la justice. Peu de mesures précises publiées.",
      pos: { frexit: 2, eurofed: -2, otan: 2, ric: 2, enr: 1 },
      deduit: ["eurofed", "enr"]
    },
    {
      id: "glucksmann", nom: "Raphaël Glucksmann", parti: "Place publique (investi par PS, Place publique et GRS)",
      site: "https://glucks2027.fr/",
      resume: "Taxe Zucman et taxation des plus gros héritages pour financer une hausse des salaires nets. Abrogation de la réforme des retraites de 2023 (âge de départ à confirmer). Fonds européen de défense de 500 Md€ financé par emprunt commun, fin du veto, dissuasion nucléaire française étendue à l'UE, forte hausse de l'aide militaire à l'Ukraine. Prolongation du parc nucléaire existant, nouveaux EPR2 seulement après examen de la Cour des comptes.",
      pos: { r62: 1, capi: -1, smic: 1, licen: -1, isf: 2, depense: -1, impent: -1, succ: -2, fonct: -1,
             sol: -2, refimm: -2, ame: -2, prefnat: -2,
             frexit: -2, eurofed: 2, otan: -2, ukraine: 2, defense: 2, protec: 1,
             nucle: 0, enr: 2, taxeco: 1, pesti: 1,
             vierep: -1, ric: -2, propor: 1, finvie: 2 },
      deduit: ["capi", "smic", "licen", "depense", "impent", "fonct", "sol", "refimm", "ame", "prefnat", "frexit", "otan", "protec", "enr", "taxeco", "pesti", "vierep", "finvie"]
    },
    {
      id: "tondelier", nom: "Marine Tondelier", parti: "Les Écologistes",
      site: "https://marinetondelier.fr/",
      resume: "« Pour une prospérité écologique » : neutralité carbone en 2040, sortie progressive du nucléaire, renouvelables et sobriété. ISF climatique, taxe Zucman, TVA verte, avion plus taxé au profit du train. Retour de la retraite à 62 ans. « République écologique et citoyenne ». Dépénalisation de l'usage des drogues avec vente réglementée. Candidature soumise au référendum interne des adhérents du 10 au 13 décembre 2026.",
      pos: { r62: 2, capi: -2, smic: 1, temps: 1, isf: 2, depense: -2, impent: -1, succ: -1, fonct: -2,
             immig: -2, sol: -2, refimm: -2, ame: -2, prefnat: -2, prisons: -1,
             frexit: -2, eurofed: 2, otan: -1, ukraine: 2, defense: 0, protec: 1,
             nucle: -2, enr: 2, taxeco: 2, pesti: 2,
             vierep: 1, ric: 2, propor: 2, finvie: 2, cannabis: 2 },
      deduit: ["capi", "smic", "temps", "depense", "impent", "succ", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "prisons", "frexit", "eurofed", "ukraine", "defense", "protec", "pesti", "propor", "finvie"]
    },
    {
      id: "batho", nom: "Delphine Batho", parti: "Génération écologie",
      site: "https://www.delphinebatho.fr/",
      resume: "La décroissance au cœur du projet : sortie des énergies fossiles, division par deux de la consommation d'énergie, sortie du nucléaire civil vers 2040-2045, priorité aux renouvelables. Réduction de la production dans les secteurs les plus polluants (mode jetable, aviation low cost, agro-industrie). Réduction du temps de travail. Sortie des pesticides de synthèse, interdiction du glyphosate et des néonicotinoïdes.",
      pos: { temps: 2, nucle: -2, enr: 2, taxeco: 2, pesti: 2, ric: 2, propor: 2, frexit: -2 },
      deduit: ["propor", "frexit"]
    },
    {
      id: "zemmour", nom: "Éric Zemmour", parti: "Reconquête",
      site: "https://www.ericzemmour.fr/",
      resume: "Objectif de deux millions d'immigrés en moins sur le quinquennat et référendum sur la politique migratoire, renvoi des délinquants étrangers. Retraite : départ porté à 64 puis 65 ans avec une part de capitalisation (chiffres incertains). Rejet de la taxe Zucman et baisse générale des impôts. Programme 2027 détaillé pas encore publié : plusieurs positions viennent de 2022.",
      pos: { r62: -2, capi: 2, smic: -1, licen: -2, temps: -2, isf: -2, depense: 2, impent: 2, succ: 2, fonct: 1,
             immig: 2, sol: 2, refimm: 2, ame: 2, prefnat: 2, prisons: 2,
             frexit: -1, eurofed: -2, otan: 1, ukraine: -1, defense: 1, protec: 1,
             nucle: 2, enr: -2, taxeco: -2, pesti: -2,
             vierep: -1, ric: 2, propor: 1, finvie: -2, cannabis: -2, nation: -1 },
      deduit: ["smic", "licen", "temps", "depense", "impent", "succ", "fonct", "sol", "ame", "prefnat", "prisons", "frexit", "eurofed", "otan", "ukraine", "defense", "protec", "nucle", "enr", "taxeco", "pesti", "vierep", "propor", "finvie", "cannabis", "nation"]
    },
    {
      id: "arthaud", nom: "Nathalie Arthaud", parti: "Lutte ouvrière",
      site: "https://www.nathalie-arthaud.info/",
      resume: "« Le camp des travailleurs » : hausse générale des salaires (minimum de 2 000 à 2 200 € net selon les sources), salaires, pensions et allocations indexés sur les prix, interdiction des licenciements sous peine de réquisition, partage du travail entre tous sans perte de salaire.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 2, temps: 2, isf: 2, depense: -2, impent: -2, succ: -2, fonct: -2,
             immig: -2, sol: -2, refimm: -2, ame: -2, prefnat: -2, prisons: -2,
             frexit: -1, otan: 2, ukraine: -2, defense: -2, protec: -2, nation: 2 },
      deduit: ["r62", "capi", "isf", "depense", "impent", "succ", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "prisons", "frexit", "otan", "ukraine", "defense", "protec", "nation"]
    },
    {
      id: "kazib", nom: "Anasse Kazib", parti: "Révolution permanente",
      site: "https://anasse2027.fr/",
      resume: "SMIC à 2 000 € et indexation de tous les salaires sur l'inflation, retraite à 60 ans, interdiction des licenciements et des suppressions d'emplois. Affrontement avec le « patronat radicalisé » et l'impérialisme français.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 2, temps: 2, isf: 2, depense: -2, impent: -2, fonct: -2,
             immig: -2, sol: -2, refimm: -2, ame: -2, prefnat: -2, prisons: -2,
             otan: 2, ukraine: -1, defense: -2, nation: 2 },
      deduit: ["capi", "temps", "isf", "depense", "impent", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "prisons", "otan", "ukraine", "defense", "nation"]
    },
    {
      id: "labib", nom: "Selma Labib", parti: "NPA-Révolutionnaires",
      site: "https://npa-revolutionnaires.org/presidentielles2027/",
      resume: "Hausse de 400 € net pour tous, aucun revenu (salaire, allocation, pension) sous 2 000 € net, échelle mobile des salaires, interdiction des licenciements. Campagne en duo avec Gaël Quirante.",
      pos: { r62: 2, capi: -2, smic: 2, licen: 2, temps: 2, isf: 2, depense: -2, impent: -2, fonct: -2,
             immig: -2, sol: -2, refimm: -2, ame: -2, prefnat: -2,
             otan: 2, defense: -2, ric: 2, nation: 2 },
      deduit: ["r62", "capi", "temps", "isf", "depense", "impent", "fonct", "immig", "sol", "refimm", "ame", "prefnat", "otan", "defense", "nation"]
    },
    {
      id: "philippot", nom: "Florian Philippot", parti: "Les Patriotes",
      site: "https://les-patriotes.fr/",
      resume: "Frexit (fin de la contribution nette à l'UE, environ 15 Md€ par an), droits de douane supplémentaires de 10 % visant notamment la Chine et le Mercosur. Retrait annoncé si Philippe de Villiers se présente.",
      pos: { immig: 1, refimm: 1, frexit: 2, eurofed: -2, otan: 2, ukraine: -2, protec: 2,
             nucle: 2, enr: -2, ric: 2 },
      deduit: ["immig", "refimm", "eurofed", "otan", "ukraine", "nucle", "enr"]
    },
    {
      id: "asselineau", nom: "François Asselineau", parti: "Union populaire républicaine",
      site: "https://upr.fr/",
      resume: "Sortie immédiate de l'UE par l'article 50, de l'euro et de l'OTAN, retour au franc. SMIC augmenté de 24 % sur le quinquennat. Budget de la police +20 %, défense à 3 % du PIB. Opposé à l'aide à l'Ukraine.",
      pos: { smic: 1, prisons: 1, frexit: 2, eurofed: -2, otan: 2, ukraine: -2, defense: 2, protec: 1,
             ric: 2, nation: 2 },
      deduit: ["protec", "nation"]
    },
    {
      id: "bertrand", nom: "Xavier Bertrand", parti: "Nous France",
      site: "https://www.nousfrance.fr/",
      resume: "Candidat indépendant. Baisse des impôts de production financée par la réduction des dépenses, refus de l'ISF. Quotas d'immigration fixés par le Parlement, révision constitutionnelle par référendum, fin du droit du sol, expulsion des étrangers condamnés. Retraite : système mixte répartition et capitalisation (âge de départ : sources divergentes). Contre la proportionnelle intégrale. Programme complet pas encore publié.",
      pos: { r62: -1, capi: 1, smic: 0, licen: -2, temps: -2, isf: -2, depense: 1, impent: 2, fonct: 1,
             immig: 2, sol: 2, refimm: 2, prefnat: -1, prisons: 1,
             frexit: -2, otan: -2, ukraine: 2,
             nucle: 2, propor: -2, cannabis: -2 },
      deduit: ["smic", "licen", "temps", "fonct", "prefnat", "frexit", "otan", "ukraine", "nucle", "cannabis"]
    },
    {
      id: "villepin", nom: "Dominique de Villepin", parti: "La France humaniste",
      site: "https://villepin.fr/",
      resume: "« Réussir à nouveau » (258 propositions) : retraite à points sans âge légal à trois étages, dont une capitalisation publique, avec référendum en 2028. « Big bang » fiscal (neuf impôts au lieu de plus de 400), retour de l'ISF mais pas de taxe Zucman, successions en ligne directe exonérées jusqu'à 1 M€. Réduction de l'immigration légale. Pilier européen dans l'OTAN, défense à 3,5 % du PIB, « Buy European Act », soutien à l'Ukraine. Poursuite des EPR2. Autoroutes rendues à l'État, référendums réguliers.",
      pos: { r62: 0, capi: 1, isf: 1, succ: 0,
             immig: 1,
             frexit: -2, eurofed: 1, otan: -1, ukraine: 1, defense: 2, protec: 1,
             nucle: 2, ric: 1, nation: 1 },
      deduit: ["frexit"]
    },
    {
      id: "lisnard", nom: "David Lisnard", parti: "Nouvelle Énergie",
      site: "https://www.unenouvelleenergie.fr/",
      resume: "Dépense publique sous 50 % du PIB en dix ans (jusqu'à 200 Md€ d'économies par an), étage de retraite par capitalisation obligatoire, âge légal à 65 ans, suppression des droits de succession entre parents et enfants. Titres de séjour divisés par huit, suppression de l'AME, délit de séjour irrégulier rétabli. Défense au-delà de 3 % du PIB, maintien dans l'OTAN, soutien à l'Ukraine. Légalisation encadrée du cannabis. Contre l'aide à mourir.",
      pos: { r62: -2, capi: 2, smic: -1, licen: -2, temps: -2, isf: -2, depense: 2, impent: 2, succ: 2, fonct: 2,
             immig: 2, ame: 2, prisons: 2,
             frexit: -2, eurofed: -1, otan: -2, ukraine: 2, defense: 2,
             nucle: 2, enr: -1, pesti: -1,
             propor: -2, finvie: -2, cannabis: 2, nation: -2 },
      deduit: ["smic", "licen", "temps", "fonct", "prisons", "nucle", "enr", "pesti", "nation"]
    },
    {
      id: "polony", nom: "Natacha Polony", parti: "Nous sommes la France",
      site: "https://www.npolony.fr/",
      resume: "Fonds souverain d'au moins 400 Md€ alimenté par l'épargne pour un million d'emplois industriels. Salaires nets +250 € par mois, priorité aux producteurs français dans la commande publique, encadrement et gel des loyers, taxe sur les gains de l'IA et de la robotisation. Recréation des écoles normales et certifications nationales anonymes. Asile externalisé sur le modèle danois.",
      pos: { smic: 1, immig: 1, protec: 2, nation: 1, frexit: -1, eurofed: -2 },
      deduit: ["frexit", "eurofed"]
    }
  ]
};
