(function () {
  "use strict";

  var D = window.AVOTE_DATA;
  var Score = window.AvoteScore;
  var CLE = "avote2027-reponses";
  var LIBELLES_ECHELLE = ["Tout à fait A", "Plutôt A", "Entre les deux", "Plutôt B", "Tout à fait B"];
  var COLONNES = ["Proposition A", "Plutôt A", "Entre les deux", "Plutôt B", "Proposition B"];

  var themesParId = {}, questionsParId = {};
  D.themes.forEach(function (t) { themesParId[t.id] = t; });
  D.questions.forEach(function (q) { questionsParId[q.id] = q; });

  // ---------- État ----------
  // reponses : { qid: {valeur: -2..2 (2 = proposition b), important} | {passe: true} }
  // inverse  : { qid: true } quand la proposition b s'affiche à gauche (tirage au sort par personne)
  var etat = charger();

  function charger() {
    var e = null;
    try { e = JSON.parse(localStorage.getItem(CLE) || "null"); } catch (err) { e = null; }
    if (!e || typeof e !== "object") e = {};
    e.reponses = e.reponses || {};
    e.index = e.index || 0;
    if (!e.inverse) e.inverse = tirerCotes();
    return e;
  }
  function tirerCotes() {
    var inv = {};
    D.questions.forEach(function (q) { if (Math.random() < 0.5) inv[q.id] = true; });
    return inv;
  }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (err) { /* ignoré */ } }
  function effacer() {
    etat = { reponses: {}, index: 0, inverse: tirerCotes() };
    sauver();
  }
  function nbRepondues() { return Object.keys(etat.reponses).length; }
  function reponsesValides() {
    var out = {};
    Object.keys(etat.reponses).forEach(function (k) {
      var r = etat.reponses[k];
      if (r && !r.passe && questionsParId[k]) out[k] = r;
    });
    return out;
  }

  // Passage entre la valeur stockée (-2..2, b = +2) et la position affichée (0..4, gauche → droite).
  function versIndex(qid, valeur) { return etat.inverse[qid] ? 2 - valeur : valeur + 2; }
  function versValeur(qid, index) { return etat.inverse[qid] ? 2 - index : index - 2; }
  function textesAffiches(q) { return etat.inverse[q.id] ? [q.b, q.a] : [q.a, q.b]; }

  // ---------- Utilitaires DOM ----------
  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (enfants || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function initiales(nom) {
    return nom.replace(/\(.*\)/, "").trim().split(/[\s-]+/).filter(function (m) { return /^[A-ZÉÈ]/.test(m); })
      .map(function (m) { return m[0]; }).slice(0, 2).join("");
  }
  var CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- Navigation ----------
  var VUES = ["accueil", "questionnaire", "resultats", "comparer", "methode"];
  function afficher(vue) {
    if (VUES.indexOf(vue) === -1) vue = "accueil";
    if (vue === "resultats" && Object.keys(reponsesValides()).length === 0) vue = "accueil";
    VUES.forEach(function (v) { $("vue-" + v).hidden = v !== vue; });
    document.querySelectorAll(".entete nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === vue) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("nav-resultats").hidden = Object.keys(reponsesValides()).length === 0;
    if (vue === "accueil") rendreAccueil();
    if (vue === "questionnaire") rendreQuestion();
    if (vue === "resultats") rendreResultats();
    if (vue === "comparer") rendreComparer();
    if (location.hash !== "#" + vue) history.replaceState(null, "", "#" + vue);
    window.scrollTo(0, 0);
  }
  function aller(vue) { if (location.hash === "#" + vue) afficher(vue); else location.hash = vue; }
  window.addEventListener("hashchange", function () { afficher(location.hash.slice(1)); });

  // ---------- Accueil ----------
  function rendreAccueil() {
    var n = nbRepondues();
    $("btn-reprendre").hidden = n === 0 || n >= D.questions.length;
    $("btn-commencer").textContent = n === 0 ? "Commencer le questionnaire" : "Recommencer à zéro";
    var liste = $("themes-accueil");
    if (!liste.childElementCount) {
      D.themes.forEach(function (t) {
        var nb = D.questions.filter(function (q) { return q.theme === t.id; }).length;
        liste.appendChild(el("li", null, [t.nom, el("span", { text: nb + " sujets" })]));
      });
    }
  }
  $("btn-commencer").addEventListener("click", function () { effacer(); aller("questionnaire"); });
  $("btn-reprendre").addEventListener("click", function () {
    var idx = D.questions.findIndex(function (q) { return !etat.reponses[q.id]; });
    etat.index = idx === -1 ? D.questions.length : idx;
    sauver();
    aller(idx === -1 ? "resultats" : "questionnaire");
  });

  // ---------- Questionnaire ----------
  function rendreEtapes(q) {
    var ol = $("etapes-themes");
    ol.innerHTML = "";
    var themeIdx = D.themes.findIndex(function (t) { return t.id === q.theme; });
    D.themes.forEach(function (t, i) {
      var qs = D.questions.filter(function (x) { return x.theme === t.id; });
      var li = el("li", { "class": i < themeIdx ? "fait" : i === themeIdx ? "actuel" : null, text: t.nom });
      if (i === themeIdx) {
        var pos = qs.findIndex(function (x) { return x.id === q.id; });
        li.style.setProperty("--p", Math.round(pos / qs.length * 100) + "%");
        li.setAttribute("aria-current", "step");
      }
      ol.appendChild(li);
    });
  }

  function rendreQuestion() {
    var total = D.questions.length;
    if (etat.index >= total) { aller("resultats"); return; }
    if (etat.index < 0) etat.index = 0;
    var q = D.questions[etat.index];
    var r = etat.reponses[q.id];
    var textes = textesAffiches(q);

    rendreEtapes(q);
    var carte = $("carte-question");
    carte.style.animation = "none"; void carte.offsetWidth; carte.style.animation = "";
    $("q-theme").textContent = themesParId[q.theme].nom;
    $("compteur").textContent = (etat.index + 1) + " / " + total;
    $("q-titre").textContent = q.titre;
    $("q-aide").textContent = q.aide || "";
    $("q-aide").hidden = !q.aide;
    $("q-gauche").textContent = textes[0];
    $("q-droite").textContent = textes[1];

    var choisi = r && !r.passe ? versIndex(q.id, r.valeur) : null;
    var echelle = $("q-echelle");
    echelle.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      (function (i) {
        echelle.appendChild(el("button", {
          "class": "point t" + i, role: "radio", "aria-checked": choisi === i ? "true" : "false",
          "aria-label": LIBELLES_ECHELLE[i], title: LIBELLES_ECHELLE[i],
          onclick: function () { repondre(i); },
          onmouseenter: function () { pencher(i); }, onmouseleave: function () { pencher(choisi); },
          onfocus: function () { pencher(i); }, onblur: function () { pencher(choisi); }
        }));
      })(i);
    }
    pencher(choisi);
    majImportant(!!(r && r.important));
    $("btn-precedent").disabled = etat.index === 0;
    $("btn-resultats-direct").hidden = Object.keys(reponsesValides()).length < 5;
  }

  function pencher(i) {
    document.querySelector(".proposition.gauche").classList.toggle("penche", i === 0 || i === 1);
    document.querySelector(".proposition.droite").classList.toggle("penche", i === 3 || i === 4);
  }
  function majImportant(actif) {
    var b = $("q-important");
    b.setAttribute("aria-pressed", actif ? "true" : "false");
  }

  var avance = null;
  function repondre(index) {
    if (avance) return;
    var q = D.questions[etat.index];
    var important = $("q-important").getAttribute("aria-pressed") === "true";
    etat.reponses[q.id] = { valeur: versValeur(q.id, index), important: important };
    sauver();
    document.querySelectorAll("#q-echelle .point").forEach(function (p, i) {
      p.setAttribute("aria-checked", i === index ? "true" : "false");
    });
    pencher(index);
    // Courte pause pour voir son choix avant de passer à la suite.
    avance = setTimeout(function () { avance = null; etat.index++; sauver(); rendreQuestion(); }, 220);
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

  $("q-important").addEventListener("click", function () {
    var actif = this.getAttribute("aria-pressed") !== "true";
    majImportant(actif);
    var r = etat.reponses[D.questions[etat.index].id];
    if (r && !r.passe) { r.important = actif; sauver(); }
  });
  $("btn-precedent").addEventListener("click", precedent);
  $("btn-passer").addEventListener("click", passer);
  $("btn-resultats-direct").addEventListener("click", function () { aller("resultats"); });
  document.addEventListener("keydown", function (e) {
    if ($("vue-questionnaire").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 5) { e.preventDefault(); repondre(n - 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); precedent(); }
  });

  // ---------- Résultats ----------
  function scoresParTheme(res) {
    var acc = {};
    res.details.forEach(function (d) {
      if (d.accord === null) return;
      var t = questionsParId[d.question].theme;
      var w = etat.reponses[d.question].important ? Score.POIDS_IMPORTANT : 1;
      acc[t] = acc[t] || { s: 0, w: 0 };
      acc[t].s += w * d.accord; acc[t].w += w;
    });
    return acc;
  }

  function rendreResultats() {
    var reps = reponsesValides();
    var nb = Object.keys(reps).length;
    var resultats = Score.calculer(D, reps);
    var premier = resultats[0];
    $("res-titre").textContent = "Le plus proche de vous : " + premier.candidat.nom + ", " + premier.score + " %";
    $("res-intro").textContent = "Classement des " + resultats.length + " candidats à partir de vos " + nb +
      " réponse" + (nb > 1 ? "s" : "") + " sur " + D.questions.length + " sujets. Ouvrez une ligne pour le détail.";
    var liste = $("classement");
    liste.innerHTML = "";
    resultats.forEach(function (res, i) { liste.appendChild(ligneResultat(res, i + 1)); });
  }

  function ligneResultat(res, rang) {
    var c = res.candidat;
    var id = "detail-" + c.id;
    var faible = res.connues < Math.max(3, res.repondues / 3);
    var fiab = res.connues + " sujet" + (res.connues > 1 ? "s" : "") + " comparé" + (res.connues > 1 ? "s" : "") +
      " sur " + res.repondues + (res.deduites ? ", dont " + res.deduites + " position" + (res.deduites > 1 ? "s" : "") + " déduite" + (res.deduites > 1 ? "s" : "") : "") +
      (faible ? " · peu de positions connues, score indicatif" : "");

    var detail = el("div", { "class": "detail", id: id, hidden: true });
    var bouton = el("button", {
      "class": "ligne", "aria-expanded": "false", "aria-controls": id,
      onclick: function () {
        var ouvert = this.getAttribute("aria-expanded") === "true";
        this.setAttribute("aria-expanded", ouvert ? "false" : "true");
        if (!ouvert && !detail.childElementCount) remplirDetail(detail, res);
        detail.hidden = ouvert;
      }
    }, [
      el("span", { "class": "rang", text: String(rang) }),
      el("span", { "class": "avatar", "aria-hidden": "true", text: initiales(c.nom) }),
      el("span", { "class": "nom" }, [el("strong", { text: c.nom }), el("small", { text: c.parti })]),
      el("span", { "class": "jauge", "aria-hidden": "true" }, [el("div", { style: "width:" + res.score + "%" })]),
      el("span", { "class": "score", text: res.score + " %" }),
      null,
      el("span", { "class": "fiab" + (faible ? " faible" : ""), text: fiab })
    ]);
    bouton.insertAdjacentHTML("beforeend", CHEVRON);
    bouton.appendChild(bouton.querySelector(".fiab"));
    return el("li", { "class": "resultat" + (rang === 1 ? " premier" : "") }, [bouton, detail]);
  }

  function remplirDetail(conteneur, res) {
    var c = res.candidat;
    conteneur.appendChild(el("p", { "class": "resume", text: c.resume }));

    var parTheme = scoresParTheme(res);
    conteneur.appendChild(el("h3", { text: "Accord par thème" }));
    conteneur.appendChild(el("div", { "class": "par-theme" }, D.themes.map(function (t) {
      var v = parTheme[t.id];
      var pct = v ? Math.round(v.s / v.w * 100) : null;
      return el("div", null, [
        el("span", { text: t.nom }),
        el("span", { "class": "mini" }, [pct === null ? null : el("i", { style: "width:" + pct + "%" })]),
        el("b", { "class": pct === null ? "vide" : null, text: pct === null ? "—" : pct + " %" })
      ]);
    })));

    conteneur.appendChild(el("h3", { text: "Sujet par sujet" }));
    conteneur.appendChild(el("div", { "class": "legende-piste" }, [
      el("span", null, [el("i", { style: "background:var(--encre)" }), "Vous"]),
      el("span", null, [el("i", { style: "background:var(--rose)" }), c.nom]),
      el("span", null, [el("i", { style: "background:repeating-linear-gradient(45deg,var(--rose) 0 3px,#ffb3cd 3px 6px)" }), "position déduite"]),
      el("span", { text: "A à gauche, B à droite, comme dans le questionnaire" })
    ]));
    conteneur.appendChild(el("ul", { "class": "sujets-detail" }, res.details.map(function (d) {
      var q = questionsParId[d.question];
      var textes = textesAffiches(q);
      var info = "A : " + textes[0] + "\nB : " + textes[1];
      var vous = versIndex(q.id, d.reponse);
      var droite;
      if (d.position === null) {
        droite = el("span", { "class": "inconnue", text: "Position inconnue" });
      } else {
        var lui = versIndex(q.id, d.position);
        droite = el("div", { "class": "piste", role: "img",
          "aria-label": "Vous : " + LIBELLES_ECHELLE[vous] + ". " + c.nom + " : " + LIBELLES_ECHELLE[lui] + (d.deduit ? " (déduite)" : "") });
        for (var i = 0; i < 5; i++) droite.appendChild(el("span", { "class": "cran", style: "left:calc(10px + " + i + " * (100% - 20px) / 4)" }));
        droite.appendChild(el("span", { "class": "marque lui" + (d.deduit ? " deduit" : ""), style: "left:calc(10px + " + lui + " * (100% - 20px) / 4)" }));
        droite.appendChild(el("span", { "class": "marque vous" + (lui === vous ? " ensemble" : ""), style: "left:calc(10px + " + vous + " * (100% - 20px) / 4)" }));
      }
      return el("li", { "class": "sujet-ligne", title: info }, [
        el("span", null, [q.titre, etat.reponses[q.id].important ? " ★" : ""]),
        droite
      ]);
    })));
    conteneur.appendChild(el("p", { "class": "lien-site" }, [
      el("a", { href: c.site, target: "_blank", rel: "noopener noreferrer", text: "Site de campagne de " + c.nom + " ↗" })
    ]));
  }

  $("btn-modifier").addEventListener("click", function () { etat.index = 0; sauver(); aller("questionnaire"); });
  var attente = null;
  $("btn-recommencer").addEventListener("click", function () {
    var b = this;
    if (attente) {
      clearTimeout(attente); attente = null; b.textContent = "Recommencer";
      effacer(); aller("questionnaire");
      return;
    }
    b.textContent = "Cliquez encore pour tout effacer";
    attente = setTimeout(function () { attente = null; b.textContent = "Recommencer"; }, 4000);
  });

  // ---------- Comparer ----------
  var themeActif = D.themes[0].id;
  var sujetActif = D.questions[0].id;

  function rendreComparer() {
    var filtres = $("filtres-themes");
    filtres.innerHTML = "";
    D.themes.forEach(function (t) {
      filtres.appendChild(el("button", {
        "class": "filtre", "aria-pressed": t.id === themeActif ? "true" : "false",
        onclick: function () {
          themeActif = t.id;
          sujetActif = D.questions.filter(function (q) { return q.theme === t.id; })[0].id;
          rendreComparer();
        }
      }, [t.nom]));
    });
    var sujets = $("sujets");
    sujets.innerHTML = "";
    D.questions.filter(function (q) { return q.theme === themeActif; }).forEach(function (q) {
      sujets.appendChild(el("button", {
        "class": "sujet", "aria-pressed": q.id === sujetActif ? "true" : "false",
        onclick: function () { sujetActif = q.id; rendreComparer(); }
      }, [q.titre]));
    });

    var q = questionsParId[sujetActif];
    var textes = textesAffiches(q);
    var cols = [[], [], [], [], []], inconnus = [];
    D.candidats.forEach(function (c) {
      var p = c.pos[q.id];
      if (typeof p !== "number") { inconnus.push(c.nom); return; }
      cols[versIndex(q.id, p)].push(c);
    });
    var axe = $("axe");
    axe.innerHTML = "";
    axe.appendChild(el("div", { "class": "propositions" }, [
      el("div", { "class": "proposition gauche" }, [el("span", { "class": "lettre", text: "A" }), el("p", { text: textes[0] })]),
      el("div", { "class": "proposition droite" }, [el("span", { "class": "lettre", text: "B" }), el("p", { text: textes[1] })])
    ]));
    axe.appendChild(el("div", { "class": "colonnes" }, cols.map(function (liste, i) {
      return el("div", { "class": "colonne" }, [el("h3", { text: COLONNES[i] })].concat(liste.map(function (c) {
        var deduit = (c.deduit || []).indexOf(q.id) !== -1;
        return el("span", { "class": "puce" + (deduit ? " deduit" : ""), title: deduit ? "Position déduite de la ligne du parti" : "Position sourcée" },
          [c.nom, el("small", { text: c.parti + (deduit ? " · déduite" : "") })]);
      })));
    })));
    if (inconnus.length) axe.appendChild(el("p", { "class": "inconnus", text: "Position inconnue : " + inconnus.join(", ") + "." }));

    var resumes = $("resumes");
    if (!resumes.childElementCount) {
      D.candidats.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); }).forEach(function (c) {
        resumes.appendChild(el("article", { "class": "resume-candidat" }, [
          el("h3", { text: c.nom }), el("p", { "class": "parti", text: c.parti }), el("p", { text: c.resume }),
          el("a", { href: c.site, target: "_blank", rel: "noopener noreferrer", text: "Site de campagne ↗" })
        ]));
      });
    }
  }

  // ---------- Démarrage ----------
  document.querySelectorAll("[data-maj]").forEach(function (n) { n.textContent = D.miseAJour; });
  document.querySelectorAll("[data-nb-questions]").forEach(function (n) { n.textContent = D.questions.length; });
  document.querySelectorAll("[data-nb-candidats]").forEach(function (n) { n.textContent = D.candidats.length; });
  sauver();
  afficher(location.hash.slice(1) || "accueil");
})();
