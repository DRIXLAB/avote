/*
 * Calcul de proximité entre les réponses de l'utilisateur et les positions des candidats.
 * Utilisable dans le navigateur (window.AvoteScore) et dans Node (module.exports) pour les tests.
 */
(function (root) {
  "use strict";

  // Poids d'une question marquée « importante ».
  var POIDS_IMPORTANT = 2;
  // Lissage : un candidat dont peu de positions sont connues est ramené vers 50 %,
  // pour qu'un accord sur deux questions seulement ne le place pas en tête.
  var LISSAGE = 3;

  /** Accord entre deux positions sur l'échelle -2..2 : 1 = identiques, 0 = opposées. */
  function accord(reponse, position) {
    return 1 - Math.abs(reponse - position) / 4;
  }

  /**
   * reponses : { [idQuestion]: { valeur: -2..2, important: bool } } (questions passées absentes)
   * Renvoie la liste des candidats triée par score décroissant.
   */
  function calculer(data, reponses) {
    var ids = Object.keys(reponses).filter(function (id) {
      return reponses[id] && typeof reponses[id].valeur === "number";
    });

    var resultats = data.candidats.map(function (c) {
      var somme = 0, poids = 0, connues = 0, deduites = 0;
      var details = [];
      ids.forEach(function (qid) {
        var r = reponses[qid];
        var p = c.pos[qid];
        var deduit = (c.deduit || []).indexOf(qid) !== -1;
        if (typeof p !== "number") {
          details.push({ question: qid, reponse: r.valeur, position: null, deduit: false, accord: null });
          return;
        }
        var w = r.important ? POIDS_IMPORTANT : 1;
        var a = accord(r.valeur, p);
        somme += w * a;
        poids += w;
        connues++;
        if (deduit) deduites++;
        details.push({ question: qid, reponse: r.valeur, position: p, deduit: deduit, accord: a });
      });
      var brut = poids > 0 ? somme / poids : null;
      var ajuste = (somme + LISSAGE * 0.5) / (poids + LISSAGE);
      return {
        candidat: c,
        score: Math.round(ajuste * 100),
        scoreBrut: brut === null ? null : Math.round(brut * 100),
        connues: connues,
        deduites: deduites,
        repondues: ids.length,
        details: details
      };
    });

    resultats.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.connues !== a.connues) return b.connues - a.connues;
      return a.candidat.nom.localeCompare(b.candidat.nom, "fr");
    });
    return resultats;
  }

  var api = { calculer: calculer, accord: accord, POIDS_IMPORTANT: POIDS_IMPORTANT, LISSAGE: LISSAGE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AvoteScore = api;
})(typeof window !== "undefined" ? window : this);
