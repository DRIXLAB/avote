/*
 * Calcul de proximité entre les réponses de l'utilisateur et les positions des candidats.
 * Utilisable dans le navigateur (window.AvoteScore) et dans Node (module.exports) pour les tests.
 *
 * Principe (détaillé dans la page « Méthode ») :
 *  - accord sur un sujet = 1 − |votre réponse − position du candidat| / 4 (1 = identiques, 0 = opposées) ;
 *  - un sujet où la position du candidat est inconnue compte comme un accord neutre de 50 % :
 *    on ne sait pas, donc on ne le favorise ni ne le pénalise ;
 *  - le score est la moyenne pondérée sur toutes vos réponses (poids double pour les sujets importants) ;
 *  - la couverture est la part (pondérée) de vos réponses pour lesquelles la position du candidat est connue.
 *    En dessous de SEUIL_CLASSEMENT, le score dit surtout « on ne sait pas » : le candidat est présenté à part.
 */
(function (root) {
  "use strict";

  var POIDS_IMPORTANT = 2;
  var NEUTRE = 0.5;
  var SEUIL_CLASSEMENT = 0.4;   // couverture minimale pour figurer dans le classement principal
  var SEUIL_FIABLE = 0.7;       // couverture à partir de laquelle la fiabilité est dite « élevée »

  /** Accord entre deux positions sur l'échelle -2..2 : 1 = identiques, 0 = opposées. */
  function accord(reponse, position) {
    return 1 - Math.abs(reponse - position) / 4;
  }

  /** Position utilisable d'un candidat sur une question, ou null (inconnue ou déduite exclue). */
  function positionDe(c, qid, options) {
    var p = c.positions && c.positions[qid];
    if (!p || typeof p.valeur !== "number") return null;
    if (p.statut === "deduite" && options && options.sansDeduites) return null;
    return p;
  }

  function niveau(couverture) {
    if (couverture >= SEUIL_FIABLE) return "elevee";
    if (couverture >= SEUIL_CLASSEMENT) return "moyenne";
    return "faible";
  }

  /**
   * reponses : { [idQuestion]: { valeur: -2..2, important: bool } } (questions passées absentes)
   * options  : { sansDeduites: bool } pour ignorer les positions déduites (elles deviennent inconnues)
   * Renvoie la liste des candidats : d'abord ceux qui sont classés, par score décroissant,
   * puis ceux dont les positions sont trop peu connues.
   */
  function calculer(data, reponses, options) {
    options = options || {};
    var themeDe = {};
    (data.questions || []).forEach(function (q) { themeDe[q.id] = q.theme; });
    var ids = Object.keys(reponses).filter(function (id) {
      return reponses[id] && typeof reponses[id].valeur === "number";
    });

    var resultats = data.candidats.map(function (c) {
      var somme = 0, poids = 0, sommeConnue = 0, poidsConnu = 0, connues = 0, deduites = 0;
      var details = [], themes = {};
      ids.forEach(function (qid) {
        var r = reponses[qid];
        var w = r.important ? POIDS_IMPORTANT : 1;
        var p = positionDe(c, qid, options);
        var th = themeDe[qid] || "";
        var t = themes[th] || (themes[th] = { repondues: 0, connues: 0, somme: 0, poids: 0 });
        t.repondues++;
        poids += w;
        if (!p) {
          somme += w * NEUTRE;
          details.push({ question: qid, reponse: r.valeur, important: !!r.important, position: null, accord: null });
          return;
        }
        var a = accord(r.valeur, p.valeur);
        somme += w * a;
        sommeConnue += w * a;
        poidsConnu += w;
        connues++;
        t.connues++; t.somme += w * a; t.poids += w;
        if (p.statut === "deduite") deduites++;
        details.push({ question: qid, reponse: r.valeur, important: !!r.important, position: p.valeur,
          deduit: p.statut === "deduite", source: p.source || null, note: p.note || null, accord: a });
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
        accordConnu: poidsConnu ? Math.round(100 * sommeConnue / poidsConnu) : null,
        couverture: Math.round(100 * couverture),
        fiabilite: niveau(couverture),
        classe: couverture >= SEUIL_CLASSEMENT,
        connues: connues,
        deduites: deduites,
        repondues: ids.length,
        themes: themes,
        details: details
      };
    });

    resultats.sort(function (a, b) {
      if (a.classe !== b.classe) return a.classe ? -1 : 1;
      if (b.score !== a.score) return b.score - a.score;
      if (b.couverture !== a.couverture) return b.couverture - a.couverture;
      return a.candidat.nom.localeCompare(b.candidat.nom, "fr");
    });
    return resultats;
  }

  var api = {
    calculer: calculer, accord: accord, positionDe: positionDe,
    POIDS_IMPORTANT: POIDS_IMPORTANT, NEUTRE: NEUTRE, SEUIL_CLASSEMENT: SEUIL_CLASSEMENT, SEUIL_FIABLE: SEUIL_FIABLE
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AvoteScore = api;
})(typeof window !== "undefined" ? window : this);
