/*
 * Calcul de proximité entre les réponses de l'utilisateur et les positions des candidats (version 4).
 * Utilisable dans le navigateur (window.AvoteScore) et dans Node (module.exports) pour les tests.
 *
 * Inspiré des outils d'aide au vote de référence et de la littérature sur leurs algorithmes
 * (détail et sources dans la page « Méthode ») :
 *  - distance « city-block » (L1) : accord = 1 − |réponse − position| / 4. Le Wahl-O-Mat applique la même
 *    logique (accord total, partiel ou nul) ; des travaux de l'ETH Zurich (Berdoz et al., IJCAI 2025) trouvent
 *    les distances L1 et angulaire plus robustes aux manipulations que la distance euclidienne (L2), sans perte de précision ;
 *  - pondération par sujet à quatre niveaux (secondaire ×0,5, normal, important ×2, essentiel ×3), comme les
 *    pondérations de smartvote et le « compte double » du Wahl-O-Mat, et pondération par thème (somme pondérée
 *    de l'aide multicritère), avec option d'équilibrage pour qu'un thème riche en sujets ne pèse pas plus ;
 *  - « lignes rouges » non compensatoires (veto de la méthode ELECTRE) : un désaccord sur un sujet essentiel
 *    ne peut pas être racheté par des accords ailleurs ;
 *  - position inconnue = accord neutre de 50 %, avec une fourchette (pire et meilleur cas) et une simulation
 *    de Monte-Carlo qui donne la probabilité, compte tenu de ce qu'on ignore, que chaque candidat soit le plus proche ;
 *  - analyse de sensibilité : le résultat est recalculé avec deux autres méthodes reconnues
 *    (distance euclidienne, modèle directionnel) pour vérifier qu'il ne dépend pas du choix de la formule ;
 *  - carte politique à deux axes (rôle de l'État dans l'économie, progressiste–conservateur), comme Kieskompas ou la
 *    smartmap : elle n'utilise pas les pondérations et ne sert pas au score.
 */
(function (root) {
  "use strict";

  var NIVEAUX = { secondaire: 0.5, normal: 1, important: 2, essentiel: 3 };
  var NIVEAUX_THEME = [0, 0.5, 1, 2];  // ignoré, secondaire, normal, prioritaire
  var NEUTRE = 0.5;
  var SEUIL_CLASSEMENT = 0.4;   // couverture minimale pour figurer dans le classement principal
  var SEUIL_FIABLE = 0.7;       // couverture à partir de laquelle la fiabilité est dite « élevée »
  var SEUIL_CARTE = 0.4;        // part minimale des sujets d'un axe connus pour placer un candidat sur la carte
  var MIN_CARTE_UTILISATEUR = 3; // réponses minimales sur chaque axe pour vous placer sur la carte
  var TIRAGES = 2000;
  var POIDS_IMPORTANT = NIVEAUX.important;

  /** Accord entre deux positions sur l'échelle -2..2 : 1 = identiques, 0 = opposées. */
  function accord(reponse, position) {
    return 1 - Math.abs(reponse - position) / 4;
  }

  /** Niveau d'importance d'une réponse (compatible avec l'ancien champ « important »). */
  function niveauDe(r) {
    if (r && NIVEAUX[r.niveau]) return r.niveau;
    return r && r.important ? "important" : "normal";
  }

  /** Position utilisable d'un candidat sur une question, ou null (inconnue ou déduite exclue). */
  function positionDe(c, qid, options) {
    var p = c.positions && c.positions[qid];
    if (!p || typeof p.valeur !== "number") return null;
    if (p.statut === "deduite" && options && options.sansDeduites) return null;
    return p;
  }

  function fiabilite(couverture) {
    if (couverture >= SEUIL_FIABLE) return "elevee";
    if (couverture >= SEUIL_CLASSEMENT) return "moyenne";
    return "faible";
  }

  /**
   * Poids de chaque réponse : niveau du sujet × poids du thème, éventuellement rééquilibré pour que
   * chaque thème retenu pèse autant, quel que soit son nombre de sujets répondus.
   * Renvoie { qid: poids } pour les seules réponses de poids non nul.
   */
  function poidsReponses(data, reponses, options) {
    options = options || {};
    var themeDe = {};
    (data.questions || []).forEach(function (q) { themeDe[q.id] = q.theme; });
    var pt = options.poidsThemes || {};
    var w = {}, parTheme = {};
    Object.keys(reponses).forEach(function (qid) {
      var r = reponses[qid];
      if (!r || typeof r.valeur !== "number") return;
      var th = themeDe[qid] || "";
      var wt = typeof pt[th] === "number" ? pt[th] : 1;
      if (wt <= 0) return;
      w[qid] = NIVEAUX[niveauDe(r)] * wt;
      (parTheme[th] = parTheme[th] || []).push(qid);
    });
    if (options.equilibrerThemes) {
      var ths = Object.keys(parTheme), n = Object.keys(w).length;
      ths.forEach(function (th) {
        var f = n / (ths.length * parTheme[th].length);
        parTheme[th].forEach(function (qid) { w[qid] *= f; });
      });
    }
    return w;
  }

  /** Côté d'une valeur : -1 (proposition a), 0 (entre les deux), 1 (proposition b). */
  function cote(v) { return v > 0 ? 1 : v < 0 ? -1 : 0; }

  /** Ligne rouge franchie : sujet essentiel, et candidat clairement de l'autre côté. */
  function franchit(r, p) {
    return niveauDe(r) === "essentiel" && cote(r.valeur) !== 0 && cote(p) === -cote(r.valeur);
  }

  /** Pire accord possible avec une réponse : position la plus éloignée de l'échelle (0 % pour ±2, 50 % pour 0). */
  function accordMin(rv) { return accord(rv, rv > 0 ? -2 : 2); }

  /** Accord minimal et maximal si une position déduite se décale d'un cran. */
  function bornesDeduite(rv, pv) {
    var mn = 1, mx = 0;
    for (var d = -1; d <= 1; d++) {
      var q = Math.max(-2, Math.min(2, pv + d)), a = accord(rv, q);
      if (a < mn) mn = a;
      if (a > mx) mx = a;
    }
    return [mn, mx];
  }

  /**
   * reponses : { [idQuestion]: { valeur: -2..2, niveau: "secondaire"|"normal"|"important"|"essentiel" } }
   * options  : { sansDeduites, poidsThemes: {theme: 0|0.5|1|2}, equilibrerThemes, lignesRouges }
   *   - sansDeduites : les positions déduites deviennent inconnues ;
   *   - lignesRouges : un candidat qui franchit une ligne rouge est « écarté » (présenté à part).
   * Renvoie la liste des candidats triée : classés, puis écartés, puis trop peu connus ; par score dans chaque groupe.
   */
  function calculer(data, reponses, options) {
    options = options || {};
    var themeDe = {};
    (data.questions || []).forEach(function (q) { themeDe[q.id] = q.theme; });
    var W = poidsReponses(data, reponses, options);
    var ids = Object.keys(W);

    var resultats = data.candidats.map(function (c) {
      var somme = 0, poids = 0, sommeConnue = 0, poidsConnu = 0, connues = 0, deduites = 0, mini = 0, maxi = 0;
      var details = [], themes = {}, rouges = [];
      ids.forEach(function (qid) {
        var r = reponses[qid];
        var w = W[qid];
        var p = positionDe(c, qid, options);
        var th = themeDe[qid] || "";
        var t = themes[th] || (themes[th] = { repondues: 0, connues: 0, somme: 0, poids: 0 });
        var niv = niveauDe(r);
        t.repondues++;
        poids += w;
        if (!p) {
          somme += w * NEUTRE;
          mini += w * accordMin(r.valeur);
          maxi += w;
          details.push({ question: qid, reponse: r.valeur, niveau: niv, important: niv === "important" || niv === "essentiel",
            position: null, accord: null });
          return;
        }
        var a = accord(r.valeur, p.valeur);
        var deduit = p.statut === "deduite";
        var b = deduit ? bornesDeduite(r.valeur, p.valeur) : [a, a];
        somme += w * a; mini += w * b[0]; maxi += w * b[1];
        sommeConnue += w * a;
        poidsConnu += w;
        connues++;
        t.connues++; t.somme += w * a; t.poids += w;
        if (deduit) deduites++;
        var rouge = franchit(r, p.valeur);
        if (rouge) rouges.push({ question: qid, deduit: deduit });
        details.push({ question: qid, reponse: r.valeur, niveau: niv, important: niv === "important" || niv === "essentiel",
          position: p.valeur, deduit: deduit, source: p.source || null, note: p.note || null, accord: a, ligneRouge: rouge });
      });
      Object.keys(themes).forEach(function (k) {
        var t = themes[k];
        t.accord = t.poids ? Math.round(100 * t.somme / t.poids) : null;
        delete t.somme; delete t.poids;
      });
      var couverture = poids ? poidsConnu / poids : 0;
      return {
        candidat: c,
        score: poids ? Math.round(100 * somme / poids) : 50,
        scoreExact: poids ? somme / poids : 0.5,
        intervalle: poids ? { min: Math.round(100 * mini / poids), max: Math.round(100 * maxi / poids) } : { min: 0, max: 100 },
        accordConnu: poidsConnu ? Math.round(100 * sommeConnue / poidsConnu) : null,
        couverture: Math.round(100 * couverture),
        fiabilite: fiabilite(couverture),
        classe: couverture >= SEUIL_CLASSEMENT,
        lignesRouges: rouges,
        ecarte: !!options.lignesRouges && rouges.length > 0,
        connues: connues,
        deduites: deduites,
        repondues: ids.length,
        themes: themes,
        details: details
      };
    });

    function groupe(r) { return !r.classe ? 2 : r.ecarte ? 1 : 0; }
    resultats.sort(function (a, b) {
      if (groupe(a) !== groupe(b)) return groupe(a) - groupe(b);
      if (b.scoreExact !== a.scoreExact) return b.scoreExact - a.scoreExact;
      if (b.couverture !== a.couverture) return b.couverture - a.couverture;
      return a.candidat.nom.localeCompare(b.candidat.nom, "fr");
    });
    return resultats;
  }

  // ---------- Robustesse ----------

  /** Générateur pseudo-aléatoire reproductible (mulberry32) : mêmes réponses, même résultat. */
  function generateur(graine) {
    var s = graine >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hacher(texte) {
    var h = 2166136261;
    for (var i = 0; i < texte.length; i++) { h ^= texte.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /** Score selon une autre méthode : « euclidienne » (L2) ou « directionnelle » (cosinus, modèle de Rabinowitz et Macdonald). */
  function scoreMethode(methode, c, reponses, W, options) {
    var s1 = 0, s2 = 0, s3 = 0, pw = 0;
    Object.keys(W).forEach(function (qid) {
      var w = W[qid], r = reponses[qid].valeur, p = positionDe(c, qid, options);
      if (methode === "euclidienne") {
        var d = p ? Math.abs(r - p.valeur) : 2;   // inconnue : demi-distance, soit 50 %
        s1 += w * d * d; pw += w * 16;
      } else {
        var v = p ? p.valeur : 0;                 // inconnue : pas de direction
        s1 += w * r * v; s2 += w * r * r; s3 += w * v * v;
      }
    });
    if (methode === "euclidienne") return pw ? 1 - Math.sqrt(s1 / pw) : 0.5;
    return s2 && s3 ? (1 + s1 / Math.sqrt(s2 * s3)) / 2 : 0.5;
  }

  /**
   * Robustesse du classement, calculée sur les candidats classés et non écartés :
   *  - premier : { idCandidat: probabilité d'être le plus proche } sur TIRAGES simulations où chaque position
   *    inconnue prend au hasard l'une des cinq positions de l'échelle (l'accord reste donc dans la fourchette)
   *    et chaque position déduite peut se décaler d'un cran ;
   *  - methodes : le candidat le plus proche selon la méthode retenue (L1) et selon deux méthodes alternatives
   *    (null si la méthode donne le même score à tous).
   */
  function robustesse(data, reponses, options, resultats) {
    options = options || {};
    resultats = resultats || calculer(data, reponses, options);
    var retenus = resultats.filter(function (r) { return r.classe && !r.ecarte; });
    var W = poidsReponses(data, reponses, options);
    var ids = Object.keys(W);
    var sortie = { tirages: TIRAGES, premier: {}, methodes: {}, candidats: retenus.length };
    if (!retenus.length || !ids.length) return sortie;

    // Pré-calcul : partie certaine du score, et éléments incertains de chaque candidat.
    var modeles = retenus.map(function (res) {
      var fixe = 0, total = 0, inconnus = [], deduits = [];
      ids.forEach(function (qid) {
        var w = W[qid], r = reponses[qid].valeur, p = positionDe(res.candidat, qid, options);
        total += w;
        if (!p) inconnus.push([w, r]);
        else if (p.statut === "deduite") deduits.push([w, r, p.valeur]);
        else fixe += w * accord(r, p.valeur);
      });
      return { id: res.candidat.id, fixe: fixe, total: total, inconnus: inconnus, deduits: deduits };
    });
    var alea = generateur(hacher(JSON.stringify([ids, ids.map(function (k) { return reponses[k].valeur; }), W, !!options.sansDeduites])));
    var gains = {};
    modeles.forEach(function (m) { gains[m.id] = 0; });
    for (var t = 0; t < TIRAGES; t++) {
      var meilleur = -1, gagnants = [];
      for (var i = 0; i < modeles.length; i++) {
        var m = modeles[i], s = m.fixe, j;
        for (j = 0; j < m.inconnus.length; j++) s += m.inconnus[j][0] * accord(m.inconnus[j][1], Math.floor(alea() * 5) - 2);
        for (j = 0; j < m.deduits.length; j++) {
          var d = m.deduits[j], u = alea(), dec = u < 0.25 ? -1 : u < 0.75 ? 0 : 1;
          s += d[0] * accord(d[1], Math.max(-2, Math.min(2, d[2] + dec)));
        }
        s /= m.total;
        if (s > meilleur + 1e-9) { meilleur = s; gagnants = [m.id]; }
        else if (Math.abs(s - meilleur) <= 1e-9) gagnants.push(m.id);
      }
      gagnants.forEach(function (id) { gains[id] += 1 / gagnants.length; });
    }
    Object.keys(gains).forEach(function (id) { sortie.premier[id] = gains[id] / TIRAGES; });

    sortie.methodes.cityblock = retenus[0].candidat.id;
    // null quand la méthode ne départage personne (ex. : modèle directionnel avec uniquement des réponses « entre les deux »).
    ["euclidienne", "directionnelle"].forEach(function (meth) {
      var best = null, bs = -Infinity, pire = Infinity;
      retenus.forEach(function (res) {
        var s = scoreMethode(meth, res.candidat, reponses, W, options);
        if (s > bs + 1e-9) { bs = s; best = res.candidat.id; }
        if (s < pire) pire = s;
      });
      sortie.methodes[meth] = retenus.length > 1 && bs - pire <= 1e-9 ? null : best;
    });
    return sortie;
  }

  // ---------- Carte politique ----------

  /** Coordonnée moyenne (-1..1) sur un axe à partir d'une fonction valeur(qid) → nombre ou null. */
  function coord(questions, valeur) {
    var s = 0, n = 0;
    questions.forEach(function (q) {
      var v = valeur(q.id);
      if (typeof v === "number") { s += q.sens * v / 2; n++; }
    });
    return { v: n ? s / n : null, n: n, total: questions.length };
  }

  /**
   * Positions sur deux axes : x = économie (-1 plus d'État, +1 plus de marché), y = société (-1 progressiste, +1 conservateur).
   * Les pondérations ne s'appliquent pas, comme dans les cartes de smartvote ou de Kieskompas.
   */
  function carte(data, reponses, options) {
    options = options || {};
    var eco = data.questions.filter(function (q) { return q.axe === "eco"; });
    var soc = data.questions.filter(function (q) { return q.axe === "soc"; });
    function valR(qid) { var r = reponses[qid]; return r && typeof r.valeur === "number" ? r.valeur : null; }
    var ux = coord(eco, valR), uy = coord(soc, valR);
    var cands = data.candidats.map(function (c) {
      function valC(qid) { var p = positionDe(c, qid, options); return p ? p.valeur : null; }
      var x = coord(eco, valC), y = coord(soc, valC);
      return { candidat: c, x: x.v, y: y.v, nx: x.n, ny: y.n,
        place: x.n >= SEUIL_CARTE * eco.length && y.n >= SEUIL_CARTE * soc.length };
    });
    return {
      axes: { eco: eco.map(function (q) { return q.id; }), soc: soc.map(function (q) { return q.id; }) },
      utilisateur: { x: ux.v, y: uy.v, nx: ux.n, ny: uy.n,
        place: ux.n >= MIN_CARTE_UTILISATEUR && uy.n >= MIN_CARTE_UTILISATEUR },
      candidats: cands
    };
  }

  var api = {
    calculer: calculer, robustesse: robustesse, carte: carte, accord: accord, positionDe: positionDe,
    niveauDe: niveauDe, poidsReponses: poidsReponses, scoreMethode: scoreMethode,
    NIVEAUX: NIVEAUX, NIVEAUX_THEME: NIVEAUX_THEME, POIDS_IMPORTANT: POIDS_IMPORTANT, NEUTRE: NEUTRE,
    SEUIL_CLASSEMENT: SEUIL_CLASSEMENT, SEUIL_FIABLE: SEUIL_FIABLE, SEUIL_CARTE: SEUIL_CARTE, TIRAGES: TIRAGES
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AvoteScore = api;
})(typeof window !== "undefined" ? window : this);
