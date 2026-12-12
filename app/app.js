(function () {
  "use strict";

  var D = window.AVOTE_DATA;
  var Score = window.AvoteScore;
  var CLE_STOCKAGE = "avote2027-reponses";

  var CHOIX = [
    { valeur: 2, libelle: "Tout à fait d'accord" },
    { valeur: 1, libelle: "Plutôt d'accord" },
    { valeur: 0, libelle: "Sans avis tranché" },
    { valeur: -1, libelle: "Plutôt pas d'accord" },
    { valeur: -2, libelle: "Pas du tout d'accord" }
  ];
  var LIBELLE_POSITION = {
    "2": "Tout à fait d'accord", "1": "Plutôt d'accord", "0": "Position intermédiaire",
    "-1": "Plutôt pas d'accord", "-2": "Pas du tout d'accord"
  };

  var themesParId = {};
  D.themes.forEach(function (t) { themesParId[t.id] = t; });
  var questionsParId = {};
  D.questions.forEach(function (q) { questionsParId[q.id] = q; });

  // État : { reponses: {qid: {valeur, important} | {passe: true}}, index }
  var etat = charger();

  function charger() {
    try {
      var brut = localStorage.getItem(CLE_STOCKAGE);
      if (brut) {
        var e = JSON.parse(brut);
        if (e && e.reponses) return { reponses: e.reponses, index: e.index || 0 };
      }
    } catch (e) { /* stockage indisponible : on repart de zéro */ }
    return { reponses: {}, index: 0 };
  }
  function sauver() {
    try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat)); } catch (e) { /* ignoré */ }
  }
  function effacer() {
    etat = { reponses: {}, index: 0 };
    try { localStorage.removeItem(CLE_STOCKAGE); } catch (e) { /* ignoré */ }
  }
  function nbRepondues() { return Object.keys(etat.reponses).length; }

  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (enfants || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function $(id) { return document.getElementById(id); }

  // ---------- Navigation ----------
  var VUES = ["accueil", "questionnaire", "resultats", "comparer", "methode"];

  function afficher(vue) {
    if (VUES.indexOf(vue) === -1) vue = "accueil";
    if (vue === "resultats" && nbRepondues() === 0) vue = "accueil";
    VUES.forEach(function (v) { $("vue-" + v).hidden = v !== vue; });
    document.querySelectorAll("nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === vue) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (vue === "accueil") rendreAccueil();
    if (vue === "questionnaire") rendreQuestion();
    if (vue === "resultats") rendreResultats();
    if (vue === "comparer") rendreComparer();
    if (location.hash !== "#" + vue) history.replaceState(null, "", "#" + vue);
    window.scrollTo(0, 0);
  }
  function aller(vue) {
    if (location.hash === "#" + vue) afficher(vue);
    else location.hash = vue;
  }
  window.addEventListener("hashchange", function () { afficher(location.hash.slice(1)); });

  // ---------- Accueil ----------
  function rendreAccueil() {
    var n = nbRepondues();
    $("btn-reprendre").hidden = n === 0;
    $("btn-commencer").textContent = n === 0 ? "Commencer" : "Recommencer à zéro";
  }

  // ---------- Questionnaire ----------
  function rendreQuestion() {
    var total = D.questions.length;
    if (etat.index >= total) { aller("resultats"); return; }
    if (etat.index < 0) etat.index = 0;
    var q = D.questions[etat.index];
    var r = etat.reponses[q.id];

    $("barre-progression").style.width = (etat.index / total * 100) + "%";
    $("compteur").textContent = "Question " + (etat.index + 1) + " sur " + total;
    $("q-theme").textContent = themesParId[q.theme].nom;
    $("q-texte").textContent = q.texte;
    $("q-aide").textContent = q.aide || "";
    $("q-aide").hidden = !q.aide;

    var conteneur = $("q-choix");
    conteneur.innerHTML = "";
    CHOIX.forEach(function (c, i) {
      var choisi = r && !r.passe && r.valeur === c.valeur;
      conteneur.appendChild(el("button", {
        "class": "choix-btn v" + String(c.valeur).replace("-", "m") + (choisi ? " choisi" : ""),
        role: "radio",
        "aria-checked": choisi ? "true" : "false",
        "data-valeur": c.valeur,
        onclick: function () { repondre(c.valeur); }
      }, [el("span", { "class": "touche", text: String(i + 1) }), c.libelle]));
    });

    $("q-important").checked = !!(r && r.important);
    $("btn-precedent").disabled = etat.index === 0;
    $("btn-resultats-direct").hidden = nbRepondues() < 5;
  }

  function repondre(valeur) {
    var q = D.questions[etat.index];
    etat.reponses[q.id] = { valeur: valeur, important: $("q-important").checked };
    etat.index++;
    sauver();
    rendreQuestion();
  }
  function passer() {
    var q = D.questions[etat.index];
    etat.reponses[q.id] = { passe: true };
    etat.index++;
    sauver();
    rendreQuestion();
  }
  function precedent() {
    if (etat.index > 0) { etat.index--; sauver(); rendreQuestion(); }
  }

  $("q-important").addEventListener("change", function () {
    var q = D.questions[etat.index];
    var r = etat.reponses[q.id];
    if (r && !r.passe) { r.important = this.checked; sauver(); }
  });
  $("btn-precedent").addEventListener("click", precedent);
  $("btn-passer").addEventListener("click", passer);
  $("btn-resultats-direct").addEventListener("click", function () { aller("resultats"); });
  $("btn-commencer").addEventListener("click", function () { effacer(); aller("questionnaire"); });
  $("btn-reprendre").addEventListener("click", function () {
    var idx = D.questions.findIndex(function (q) { return !etat.reponses[q.id]; });
    etat.index = idx === -1 ? D.questions.length : idx;
    sauver();
    aller(idx === -1 ? "resultats" : "questionnaire");
  });

  document.addEventListener("keydown", function (e) {
    if ($("vue-questionnaire").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target && e.target.tagName === "INPUT" && e.key === " ") return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 5) { e.preventDefault(); repondre(CHOIX[n - 1].valeur); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); precedent(); }
  });

  // ---------- Résultats ----------
  function reponsesValides() {
    var out = {};
    Object.keys(etat.reponses).forEach(function (k) {
      var r = etat.reponses[k];
      if (r && !r.passe && questionsParId[k]) out[k] = r;
    });
    return out;
  }

  function rendreResultats() {
    var reps = reponsesValides();
    var nb = Object.keys(reps).length;
    var liste = $("classement");
    liste.innerHTML = "";
    if (nb === 0) {
      $("res-intro").textContent = "Vous n'avez répondu à aucune question. Répondez à quelques affirmations pour obtenir un résultat.";
      return;
    }
    $("res-intro").textContent = "Classement établi à partir de vos " + nb + " réponse" + (nb > 1 ? "s" : "") +
      " sur " + D.questions.length + " questions.";

    var resultats = Score.calculer(D, reps);
    resultats.forEach(function (res, i) {
      liste.appendChild(carteResultat(res, i + 1));
    });
  }

  function carteResultat(res, rang) {
    var c = res.candidat;
    var detailsId = "details-" + c.id;
    var fiabilite = res.connues + " position" + (res.connues > 1 ? "s" : "") + " connue" + (res.connues > 1 ? "s" : "") +
      " sur " + res.repondues + " réponse" + (res.repondues > 1 ? "s" : "");
    if (res.deduites > 0) fiabilite += ", dont " + res.deduites + " déduite" + (res.deduites > 1 ? "s" : "");
    var faible = res.connues < Math.max(3, res.repondues / 3);

    var tableau = el("table", { "class": "detail-table" }, [
      el("thead", null, [el("tr", null, [
        el("th", { scope: "col", text: "Affirmation" }),
        el("th", { scope: "col", text: "Vous" }),
        el("th", { scope: "col", text: c.nom })
      ])]),
      el("tbody", null, res.details.map(function (d) {
        var q = questionsParId[d.question];
        var posCell = d.position === null
          ? el("td", { "class": "inconnue", text: "Inconnue" })
          : el("td", { "class": "pos p" + String(d.position).replace("-", "m") }, [
              LIBELLE_POSITION[String(d.position)],
              d.deduit ? el("span", { "class": "badge deduit", text: "déduite" }) : null
            ]);
        var accordTxt = d.accord === null ? "" : (d.accord >= 0.75 ? " accord" : d.accord <= 0.25 ? " desaccord" : "");
        return el("tr", { "class": accordTxt.trim() }, [
          el("td", { text: q.texte }),
          el("td", { "class": "pos p" + String(d.reponse).replace("-", "m"), text: LIBELLE_POSITION[String(d.reponse)].replace("Position intermédiaire", "Sans avis tranché") }),
          posCell
        ]);
      }))
    ]);

    var details = el("div", { "class": "details", id: detailsId, hidden: "" }, [
      el("p", { "class": "resume", text: c.resume }),
      tableau
    ]);
    var bouton = el("button", {
      "class": "btn lien", "aria-expanded": "false", "aria-controls": detailsId,
      onclick: function () {
        var ouvert = this.getAttribute("aria-expanded") === "true";
        this.setAttribute("aria-expanded", ouvert ? "false" : "true");
        this.textContent = ouvert ? "Voir le détail" : "Masquer le détail";
        details.hidden = ouvert;
      }
    }, ["Voir le détail"]);

    return el("li", { "class": "resultat" + (rang <= 3 ? " podium" : "") }, [
      el("div", { "class": "resultat-tete" }, [
        el("span", { "class": "rang", text: String(rang) }),
        el("div", { "class": "identite" }, [
          el("h3", { text: c.nom }),
          el("p", { "class": "parti", text: c.parti })
        ]),
        el("span", { "class": "pourcentage", text: res.score + " %" })
      ]),
      el("div", { "class": "jauge", role: "img", "aria-label": "Proximité : " + res.score + " %" }, [
        el("div", { "class": "jauge-remplie", style: "width:" + res.score + "%" })
      ]),
      el("p", { "class": "fiabilite" + (faible ? " faible" : "") }, [
        fiabilite,
        faible ? " — peu de positions connues, score peu significatif" : ""
      ]),
      el("div", { "class": "resultat-actions" }, [
        bouton,
        el("a", { "class": "btn lien", href: c.site, target: "_blank", rel: "noopener noreferrer", text: "Site de campagne ↗" })
      ]),
      details
    ]);
  }

  $("btn-modifier").addEventListener("click", function () { etat.index = 0; sauver(); aller("questionnaire"); });
  // Confirmation en deux clics (les boîtes confirm() sont bloquées dans certains cadres).
  var attenteConfirmation = null;
  $("btn-recommencer").addEventListener("click", function () {
    var b = this;
    if (attenteConfirmation) {
      clearTimeout(attenteConfirmation); attenteConfirmation = null;
      b.textContent = "Recommencer";
      effacer(); aller("questionnaire");
      return;
    }
    b.textContent = "Cliquez à nouveau pour tout effacer";
    attenteConfirmation = setTimeout(function () { attenteConfirmation = null; b.textContent = "Recommencer"; }, 4000);
  });

  // ---------- Comparer ----------
  var themeActif = D.themes[0].id;

  function rendreComparer() {
    var filtres = $("filtres-themes");
    filtres.innerHTML = "";
    D.themes.forEach(function (t) {
      filtres.appendChild(el("button", {
        "class": "filtre" + (t.id === themeActif ? " actif" : ""),
        "aria-pressed": t.id === themeActif ? "true" : "false",
        onclick: function () { themeActif = t.id; rendreComparer(); }
      }, [t.nom]));
    });

    var questions = D.questions.filter(function (q) { return q.theme === themeActif; });
    var table = $("tableau-positions");
    table.innerHTML = "";
    table.appendChild(el("caption", { "class": "visuellement-cache", text: "Positions des candidats : " + themesParId[themeActif].nom }));
    table.appendChild(el("thead", null, [el("tr", null,
      [el("th", { scope: "col", text: "Candidat" })].concat(questions.map(function (q) {
        return el("th", { scope: "col", title: q.texte }, [el("span", { text: q.texte })]);
      }))
    )]));
    table.appendChild(el("tbody", null, D.candidats.map(function (c) {
      return el("tr", null, [el("th", { scope: "row" }, [c.nom, el("small", { text: c.parti })])].concat(
        questions.map(function (q) {
          var p = c.pos[q.id];
          var deduit = (c.deduit || []).indexOf(q.id) !== -1;
          var libelle = typeof p === "number" ? LIBELLE_POSITION[String(p)] + (deduit ? " (déduite)" : "") : "Position inconnue";
          return el("td", { title: c.nom + " — " + q.texte + " : " + libelle }, [
            el("span", {
              "class": "pastille " + (typeof p === "number" ? "p" + String(p).replace("-", "m") : "pnull") + (deduit ? " hachure" : ""),
              role: "img", "aria-label": libelle
            })
          ]);
        })
      ));
    })));

    var resumes = $("resumes");
    if (!resumes.childElementCount) {
      D.candidats.forEach(function (c) {
        resumes.appendChild(el("article", { "class": "carte resume-candidat" }, [
          el("h3", { text: c.nom }),
          el("p", { "class": "parti", text: c.parti }),
          el("p", { text: c.resume }),
          el("a", { href: c.site, target: "_blank", rel: "noopener noreferrer", text: "Site de campagne ↗" })
        ]));
      });
    }
  }

  // ---------- Initialisation ----------
  document.querySelectorAll("[data-maj]").forEach(function (n) { n.textContent = D.miseAJour; });
  document.querySelectorAll("[data-nb-questions]").forEach(function (n) { n.textContent = D.questions.length; });
  document.querySelectorAll("[data-nb-candidats]").forEach(function (n) { n.textContent = D.candidats.length; });
  afficher(location.hash.slice(1) || "accueil");
})();
