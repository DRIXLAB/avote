(function () {
  "use strict";

  var D = window.AVOTE_DATA;
  var Score = window.AvoteScore;
  var CLE = "avote2027-reponses";
  var LIBELLES_ECHELLE = ["Tout à fait A", "Plutôt A", "Entre les deux", "Plutôt B", "Tout à fait B"];

  var themesParId = {}, questionsParId = {};
  D.themes.forEach(function (t) { themesParId[t.id] = t; });
  D.questions.forEach(function (q) { questionsParId[q.id] = q; });

  // ---------- État ----------
  // reponses : { qid: {valeur: -2..2 (2 = proposition b), niveau: secondaire|normal|important|essentiel} | {passe: true} }
  // poidsThemes : { theme: 0|0.5|1|2 } ; equilibrer, lignesRouges, sansDeduites : réglages des résultats
  // inverse  : { qid: true } quand la proposition b s'affiche à gauche (tirage au sort par personne)
  var etat = charger();

  function charger() {
    var e = null;
    try { e = JSON.parse(localStorage.getItem(CLE) || "null"); } catch (err) { e = null; }
    if (!e || typeof e !== "object" || Array.isArray(e)) e = {};
    e.reponses = nettoyerReponses(e.reponses);
    e.index = Number.isInteger(e.index) && e.index > 0 ? e.index : 0;
    e.inverse = tirerCotes(e.inverse && typeof e.inverse === "object" ? e.inverse : {});
    if (!e.poidsThemes || typeof e.poidsThemes !== "object") delete e.poidsThemes;
    return e;
  }
  // Ne garde que des réponses bien formées : un stockage abîmé ou d'une ancienne version ne doit rien casser.
  function nettoyerReponses(brut) {
    var out = {};
    if (!brut || typeof brut !== "object") return out;
    Object.keys(brut).forEach(function (k) {
      var r = brut[k];
      if (!r || typeof r !== "object") return;
      if (r.passe === true) out[k] = { passe: true };
      else if ([-2, -1, 0, 1, 2].indexOf(r.valeur) !== -1) out[k] = { valeur: r.valeur, niveau: Score.niveauDe(r) };
    });
    return out;
  }
  // Tire au sort le côté de chaque question qui n'a pas encore été tirée (nouvelles questions comprises).
  function tirerCotes(inv) {
    inv = inv || {};
    D.questions.forEach(function (q) { if (!(q.id in inv)) inv[q.id] = Math.random() < 0.5; });
    return inv;
  }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (err) { /* ignoré */ } }
  function aDesDonnees() { try { return localStorage.getItem(CLE) !== null; } catch (err) { return false; } }
  // Efface tout ce que le site a gardé sur l'appareil, réglages compris.
  function effacerTout(idEtat) {
    annulerAvance();
    try { localStorage.removeItem(CLE); } catch (err) { /* ignoré */ }
    etat = { reponses: {}, index: 0, inverse: tirerCotes() };
    $("nav-resultats").hidden = true;
    majConfidentialite();
    ["conf-etat", "conf-etat-methode"].forEach(function (id) { $(id).textContent = ""; });
    $(idEtat).textContent = "Vos données ont été effacées de cet appareil.";
    if (!$("vue-accueil").hidden) rendreAccueil();
  }
  function majConfidentialite() {
    var present = aDesDonnees();
    $("btn-effacer-tout").hidden = !present;
    $("btn-effacer-tout-methode").hidden = !present;
  }
  // Efface les réponses mais garde les réglages des résultats.
  function effacer() {
    annulerAvance();
    etat = { reponses: {}, index: 0, inverse: tirerCotes(), sansDeduites: etat.sansDeduites,
      poidsThemes: etat.poidsThemes, equilibrer: etat.equilibrer, lignesRouges: etat.lignesRouges };
    sauver();
  }
  // Sujets traités (répondus ou passés), sans compter d'anciens identifiants qui n'existent plus.
  function nbRepondues() { return Object.keys(etat.reponses).filter(function (k) { return questionsParId[k]; }).length; }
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
  // Seuls les liens https sont rendus cliquables : une adresse inattendue dans data.js
  // (javascript:, data:…) ne doit jamais devenir un lien, même si la vérification n'a pas tourné.
  function lienSur(url) { return typeof url === "string" && /^https:\/\/[^\s"<>]+$/.test(url) ? url : null; }
  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "style") n.style.cssText = v;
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
  var CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- Navigation ----------
  var VUES = ["accueil", "questionnaire", "resultats", "methode"];
  function afficher(vue) {
    finirAvance();
    if (VUES.indexOf(vue) === -1) vue = "accueil";
    if (vue === "resultats" && Object.keys(reponsesValides()).length === 0) vue = "accueil";
    // Questionnaire déjà terminé : on le reprend au début pour revoir ses réponses.
    if (vue === "questionnaire" && etat.index >= D.questions.length) { etat.index = 0; sauver(); }
    // L'adresse est mise à jour avant le rendu, pour qu'une redirection pendant le rendu ne soit pas écrasée.
    if (location.hash !== "#" + vue) history.replaceState(null, "", "#" + vue);
    VUES.forEach(function (v) { $("vue-" + v).hidden = v !== vue; });
    document.querySelectorAll(".entete nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === vue) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("nav-resultats").hidden = Object.keys(reponsesValides()).length === 0;
    ["conf-etat", "conf-etat-methode"].forEach(function (id) { $(id).textContent = ""; });
    majConfidentialite();
    if (vue === "accueil") rendreAccueil();
    if (vue === "questionnaire") rendreQuestion();
    if (vue === "resultats") rendreResultats();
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
    ol.style.setProperty("--n", D.themes.length);
    var themeIdx = D.themes.findIndex(function (t) { return t.id === q.theme; });
    D.themes.forEach(function (t, i) {
      var qs = D.questions.filter(function (x) { return x.theme === t.id; });
      var li = el("li", { "class": i < themeIdx ? "fait" : i === themeIdx ? "actuel" : null, text: t.nom, title: t.nom });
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
    var numTheme = D.themes.findIndex(function (t) { return t.id === q.theme; }) + 1;
    $("q-theme").textContent = "Thème " + numTheme + "/" + D.themes.length + " · " + themesParId[q.theme].nom;
    $("compteur").textContent = (etat.index + 1) + " / " + total;
    $("q-titre").textContent = q.titre;
    $("q-aide").textContent = q.aide || "";
    $("q-aide").hidden = !q.aide;
    $("q-gauche").textContent = textes[0];
    $("q-droite").textContent = textes[1];
    // Contexte : les arguments suivent la proposition, quel que soit le côté où elle s'affiche.
    $("q-contexte").hidden = !q.contexte;
    $("q-contexte-texte").textContent = q.contexte || "";
    var args = q.arguments ? (etat.inverse[q.id] ? [q.arguments.b, q.arguments.a] : [q.arguments.a, q.arguments.b]) : ["", ""];
    $("q-arg-gauche").textContent = args[0];
    $("q-arg-droite").textContent = args[1];
    document.querySelector(".arguments").hidden = !q.arguments;

    var choisi = r && !r.passe ? versIndex(q.id, r.valeur) : null;
    var echelle = $("q-echelle");
    // Au clavier, le focus reste dans l'échelle d'une question à l'autre.
    var focusEchelle = echelle.contains(document.activeElement);
    echelle.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      (function (i) {
        echelle.appendChild(el("button", {
          "class": "point t" + i, role: "radio", "aria-checked": choisi === i ? "true" : "false",
          tabindex: i === (choisi === null ? 2 : choisi) ? "0" : "-1",
          "aria-label": LIBELLES_ECHELLE[i], title: LIBELLES_ECHELLE[i],
          onclick: function () { repondre(i); },
          onmouseenter: function () { pencher(i); }, onmouseleave: function () { pencher(choisi); },
          onfocus: function () { pencher(i); }, onblur: function () { pencher(choisi); }
        }));
      })(i);
    }
    pencher(choisi);
    if (focusEchelle) echelle.querySelector("[tabindex=\"0\"]").focus();
    majNiveau(r && !r.passe ? Score.niveauDe(r) : null);
    $("btn-precedent").disabled = etat.index === 0;
    $("btn-resultats-direct").hidden = Object.keys(reponsesValides()).length < 5;
  }

  function pencher(i) {
    document.querySelector(".proposition.gauche").classList.toggle("penche", i === 0 || i === 1);
    document.querySelector(".proposition.droite").classList.toggle("penche", i === 3 || i === 4);
  }
  // Aucune importance n'est choisie par défaut : il faut la donner avant de répondre.
  var niveauCourant = null;
  function majNiveau(niveau) {
    niveauCourant = niveau;
    document.querySelectorAll("#q-poids button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-niveau") === niveau ? "true" : "false");
    });
    $("carte-question").classList.toggle("sans-niveau", !niveau);
    $("poids-bloc").classList.remove("secoue");
    $("echelle-consigne").textContent = "";
  }
  function rappelerNiveau() {
    var bloc = $("poids-bloc");
    bloc.classList.remove("secoue"); void bloc.offsetWidth; bloc.classList.add("secoue");
    $("echelle-consigne").textContent = "Choisissez d'abord l'importance de ce sujet pour vous (étape 1).";
    bloc.querySelector("button").focus();
  }

  // Après une réponse, courte pause avant la question suivante. Toute autre action pendant la pause
  // (passer, revenir, changer de page) termine ou annule d'abord ce passage, pour ne rien perdre ni sauter.
  var avance = null;
  function annulerAvance() { if (avance) { clearTimeout(avance); avance = null; } }
  function finirAvance() {
    if (!avance) return false;
    annulerAvance();
    etat.index++;
    sauver();
    return true;
  }
  // Vrai quand le questionnaire est fini mais que la vue n'a pas encore basculé vers les résultats
  // (le changement d'adresse est asynchrone) : un clic ou une touche dans cet intervalle est ignoré.
  function horsQuestionnaire() { return etat.index >= D.questions.length; }
  function repondre(index) {
    if (avance || horsQuestionnaire()) return;
    if (!niveauCourant) { rappelerNiveau(); return; }
    var q = D.questions[etat.index];
    etat.reponses[q.id] = { valeur: versValeur(q.id, index), niveau: niveauCourant };
    sauver();
    document.querySelectorAll("#q-echelle .point").forEach(function (p, i) {
      p.setAttribute("aria-checked", i === index ? "true" : "false");
      p.setAttribute("tabindex", i === index ? "0" : "-1");
    });
    pencher(index);
    // Courte pause pour voir son choix avant de passer à la suite.
    avance = setTimeout(function () { finirAvance(); rendreQuestion(); }, 220);
  }
  function passer() {
    if (finirAvance()) { rendreQuestion(); return; }   // la réponse donnée est gardée
    if (horsQuestionnaire()) return;
    var q = D.questions[etat.index];
    etat.reponses[q.id] = { passe: true };
    etat.index++;
    sauver();
    rendreQuestion();
  }
  function precedent() {
    annulerAvance();
    if (etat.index > 0) { etat.index--; sauver(); }
    rendreQuestion();
  }

  function choisirNiveau(niveau) {
    if (avance || horsQuestionnaire()) return;
    majNiveau(niveau);
    var q = D.questions[etat.index];
    var r = q && etat.reponses[q.id];
    if (r && !r.passe) { r.niveau = niveauCourant; delete r.important; sauver(); }
  }
  document.querySelectorAll("#q-poids button").forEach(function (b) {
    b.addEventListener("click", function () { choisirNiveau(b.getAttribute("data-niveau")); });
  });
  $("btn-precedent").addEventListener("click", precedent);
  $("btn-passer").addEventListener("click", passer);
  $("btn-resultats-direct").addEventListener("click", function () { aller("resultats"); });
  document.addEventListener("keydown", function (e) {
    if ($("vue-questionnaire").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var n = parseInt(e.key, 10);
    var points = Array.prototype.slice.call(document.querySelectorAll("#q-echelle .point"));
    var i = points.indexOf(document.activeElement);
    var raccourci = e.key.length === 1 && document.querySelector("#q-poids [data-touche=\"" + e.key.toLowerCase() + "\"]");
    if (raccourci) { e.preventDefault(); choisirNiveau(raccourci.getAttribute("data-niveau")); }
    else if (n >= 1 && n <= 5) { e.preventDefault(); repondre(n - 1); }
    else if (i !== -1 && /^Arrow(Left|Right|Up|Down)$/.test(e.key)) {
      // Dans l'échelle (groupe de boutons radio), les flèches déplacent le focus sans répondre ;
      // Entrée ou Espace valident le point.
      e.preventDefault();
      var j = Math.max(0, Math.min(4, i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1)));
      points[i].setAttribute("tabindex", "-1");
      points[j].setAttribute("tabindex", "0");
      points[j].focus();
    }
    else if (e.key === "ArrowLeft") { e.preventDefault(); precedent(); }
  });

  // ---------- Résultats ----------
  var NIVEAUX = { elevee: "Fiabilité élevée", moyenne: "Fiabilité moyenne", faible: "Fiabilité faible" };
  var NIVEAUX_THEME = [[0, "Ignoré"], [0.5, "Secondaire"], [1, "Normal"], [2, "Prioritaire"]];
  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
  function pct(x) { return Math.round(100 * x) + " %"; }
  function nomDe(id) { var c = D.candidats.find(function (x) { return x.id === id; }); return c ? c.nom : id; }
  // « de » ou « d' » selon la première lettre : « d'Olivier Becht », « de Marine Le Pen ».
  function de(nom) { return (/^[aeiouyhàâéèêëîïôöûüAEIOUYHÀÂÉÈÊËÎÏÔÖÛÜ]/.test(nom) ? "d'" : "de ") + nom; }
  function nomCourt(nom) { var n = nom.replace(/\s*\(.*\)/, "").trim().split(" "); return n.length > 1 ? n.slice(1).join(" ") : n[0]; }

  function optionsCalcul() {
    return {
      sansDeduites: !!etat.sansDeduites,
      poidsThemes: etat.poidsThemes || {},
      equilibrerThemes: !!etat.equilibrer,
      lignesRouges: etat.lignesRouges !== false
    };
  }

  // Ce qui doit survivre à un nouveau rendu des résultats : lignes ouvertes et bouton qui a le focus.
  function memoriserResultats() {
    var ouverts = {};
    document.querySelectorAll("#vue-resultats .ligne[aria-expanded=\"true\"]").forEach(function (b) { ouverts[b.getAttribute("aria-controls")] = true; });
    var f = document.activeElement;
    return { ouverts: ouverts, focus: f && f.getAttribute ? f.getAttribute("data-cle") : null };
  }
  function restaurerResultats(m) {
    Object.keys(m.ouverts).forEach(function (id) {
      var b = document.querySelector("#vue-resultats .ligne[aria-controls=\"" + id + "\"]");
      if (b) b.click();
    });
    if (m.focus) { var f = document.querySelector("[data-cle=\"" + m.focus + "\"]"); if (f) f.focus(); }
  }

  function rendreResultats() {
    var memoire = memoriserResultats();
    var reps = reponsesValides();
    var nb = Object.keys(reps).length;
    var opts = optionsCalcul();
    $("opt-deduites").checked = !etat.sansDeduites;
    $("opt-equilibrer").checked = !!etat.equilibrer;
    $("opt-lignes-rouges").checked = opts.lignesRouges;
    var aDesLignesRouges = Object.keys(reps).some(function (k) { return Score.niveauDe(reps[k]) === "essentiel"; });
    $("lbl-lignes-rouges").hidden = !aDesLignesRouges;
    rendrePoidsThemes();

    var resultats = Score.calculer(D, reps, opts);
    var classes = resultats.filter(function (r) { return r.classe && !r.ecarte; });
    var ecartes = resultats.filter(function (r) { return r.classe && r.ecarte; });
    var autres = resultats.filter(function (r) { return !r.classe; });
    var premier = classes[0] || ecartes[0] || resultats[0];
    $("res-titre").textContent = classes.length
      ? "Le plus proche de vous : " + premier.candidat.nom + ", " + premier.score + " %"
      : "Aucun candidat ne peut être classé avec ces réglages";
    var nbPris = Object.keys(Score.poidsReponses(D, reps, opts)).length;
    $("res-intro").textContent = "Classement établi à partir de " +
      (nbPris === nb ? "vos " + pluriel(nb, "réponse") : nbPris + " de vos " + pluriel(nb, "réponse") + " (thèmes ignorés exclus)") +
      ". Ouvrez une ligne pour voir le détail, thème par thème et sujet par sujet, avec les sources.";

    remplirListe("classement", classes, true);
    remplirListe("ecartes", ecartes, false);
    $("bloc-ecartes").hidden = ecartes.length === 0;
    remplirListe("insuffisants", autres, false);
    $("bloc-insuffisants").hidden = autres.length === 0;

    rendreRobustesse(reps, opts, resultats, classes);
    rendreCarte(reps, opts);
    restaurerResultats(memoire);
  }
  function remplirListe(id, liste, numeroter) {
    var ol = $(id);
    ol.innerHTML = "";
    liste.forEach(function (res, i) { ol.appendChild(ligneResultat(res, numeroter ? i + 1 : null)); });
  }

  function rendrePoidsThemes() {
    var conteneur = $("liste-poids-themes");
    conteneur.innerHTML = "";
    var pt = etat.poidsThemes || {};
    D.themes.forEach(function (t) {
      var actuel = typeof pt[t.id] === "number" ? pt[t.id] : 1;
      conteneur.appendChild(el("div", { "class": "ligne-poids" }, [
        el("span", { "class": "nom-theme", id: "pt-" + t.id, text: t.nom }),
        el("div", { "class": "segments", role: "group", "aria-labelledby": "pt-" + t.id }, NIVEAUX_THEME.map(function (n) {
          return el("button", {
            type: "button", "aria-pressed": n[0] === actuel ? "true" : "false", text: n[1], "data-cle": "pt-" + t.id + "-" + n[0],
            onclick: function () {
              etat.poidsThemes = etat.poidsThemes || {};
              if (n[0] === 1) delete etat.poidsThemes[t.id]; else etat.poidsThemes[t.id] = n[0];
              sauver();
              rendreResultats();
            }
          });
        }))
      ]));
    });
    var modifies = Object.keys(pt).length;
    $("themes-poids").querySelector("summary").textContent = "Pondérer les thèmes" + (modifies ? " (" + pluriel(modifies, "thème") + " modifié" + (modifies > 1 ? "s" : "") + ")" : "");
  }
  $("opt-deduites").addEventListener("change", function () { etat.sansDeduites = !this.checked; sauver(); rendreResultats(); });
  $("opt-equilibrer").addEventListener("change", function () { etat.equilibrer = this.checked; sauver(); rendreResultats(); });
  $("opt-lignes-rouges").addEventListener("change", function () { etat.lignesRouges = this.checked; sauver(); rendreResultats(); });

  // Robustesse : simulations, écart, autres méthodes, sans positions déduites.
  function rendreRobustesse(reps, opts, resultats, classes) {
    var bloc = $("robustesse");
    bloc.hidden = classes.length === 0;
    if (!classes.length) return;
    var rb = Score.robustesse(D, reps, opts, resultats);
    var probas = Object.keys(rb.premier).map(function (id) { return [id, rb.premier[id]]; })
      .sort(function (a, b) { return b[1] - a[1]; });
    var meilleur = probas[0];
    var verdict;
    if (meilleur[1] >= 0.9) verdict = ["Résultat net. ", nomDe(meilleur[0]) + " reste le plus proche de vous dans " + pct(meilleur[1]) + " des simulations où l'on fait varier les positions inconnues ou déduites."];
    else if (meilleur[1] >= 0.6) verdict = ["Résultat probable. ", nomDe(meilleur[0]) + " est le plus proche dans " + pct(meilleur[1]) + " des simulations, mais ce qu'on ignore des programmes laisse une chance à d'autres."];
    else verdict = ["Résultat serré. ", "Aucun candidat n'est le plus proche dans plus de 60 % des simulations : regardez le détail des premiers avant de conclure."];
    var v = $("rob-verdict");
    v.innerHTML = "";
    v.className = "verdict " + (meilleur[1] >= 0.9 ? "net" : meilleur[1] >= 0.6 ? "probable" : "serre");
    v.appendChild(el("strong", { text: verdict[0] }));
    v.appendChild(document.createTextNode(verdict[1]));

    var zone = $("rob-probas");
    zone.innerHTML = "";
    zone.appendChild(el("p", { "class": "legende-probas", text: "Probabilité d'être le plus proche de vous (" + rb.tirages + " simulations)" }));
    var montres = probas.filter(function (p) { return p[1] >= 0.01; }).slice(0, 5);
    var reste = 1 - montres.reduce(function (s, p) { return s + p[1]; }, 0);
    montres.forEach(function (p) {
      zone.appendChild(el("div", { "class": "proba" }, [
        el("span", { "class": "nom-proba", text: nomDe(p[0]) }),
        el("span", { "class": "barre-proba", "aria-hidden": "true" }, [el("i", { style: "width:" + Math.max(1, 100 * p[1]) + "%" })]),
        el("b", { text: Math.round(100 * p[1]) < 1 ? "< 1 %" : pct(p[1]) })
      ]));
    });
    if (reste >= 0.005) zone.appendChild(el("p", { "class": "reste", text: "Autres candidats : " + (reste < 0.01 ? "< 1 %" : pct(reste)) }));

    var tests = $("rob-tests");
    tests.innerHTML = "";
    function test(ok, texte) { tests.appendChild(el("li", { "class": ok ? "ok" : "diff" }, [el("span", { "class": "icone", "aria-hidden": "true", text: ok ? "✓" : "≠" }), texte])); }
    if (classes.length > 1) {
      var ecart = classes[0].score - classes[1].score;
      test(ecart >= 5, "Écart avec le deuxième (" + classes[1].candidat.nom + ") : " + pluriel(ecart, "point") + (ecart < 5 ? ", faible" : ""));
    }
    var p1 = classes[0].candidat.id;
    [["euclidienne", "la distance euclidienne"], ["directionnelle", "le modèle directionnel"]].forEach(function (m) {
      var id = rb.methodes[m[0]];
      if (!id) return;   // la méthode ne départage personne : rien à comparer
      test(id === p1, id === p1 ? "Même premier avec " + m[1] : "Avec " + m[1] + ", le plus proche serait " + nomDe(id));
    });
    if (!opts.sansDeduites) {
      var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; }); o2.sansDeduites = true;
      var sans = Score.calculer(D, reps, o2).filter(function (r) { return r.classe && !r.ecarte; });
      if (sans.length) test(sans[0].candidat.id === p1, sans[0].candidat.id === p1
        ? "Même premier sans les positions déduites"
        : "Sans les positions déduites, le plus proche serait " + sans[0].candidat.nom);
      else test(false, "Sans les positions déduites, trop peu de positions sont connues pour classer les candidats");
    }
  }

  function ligneResultat(res, rang) {
    var c = res.candidat;
    var id = "detail-" + c.id;
    var it = res.intervalle;
    var fiab = el("span", { "class": "fiab" }, [
      el("span", { "class": "niv " + res.fiabilite, text: NIVEAUX[res.fiabilite] }),
      " · position connue sur " + res.connues + " de vos " + pluriel(res.repondues, "réponse") + " (couverture " + res.couverture + " %)" +
      (res.deduites ? ", dont " + pluriel(res.deduites, "déduite") : "") +
      (it.max > it.min ? " · fourchette " + it.min + "–" + it.max + " %" : "")
    ]);
    var rouges = res.lignesRouges.length ? el("span", { "class": "alerte-rouge" }, [
      "Ligne rouge franchie : " + res.lignesRouges.map(function (l) {
        return questionsParId[l.question].titre + (l.deduit ? " (position déduite)" : "");
      }).join(", ")
    ]) : null;

    var detail = el("div", { "class": "detail", id: id, hidden: true });
    var bouton = el("button", {
      "class": "ligne", "aria-expanded": "false", "aria-controls": id, "data-cle": "ligne-" + c.id,
      onclick: function () {
        var ouvert = this.getAttribute("aria-expanded") === "true";
        this.setAttribute("aria-expanded", ouvert ? "false" : "true");
        if (!ouvert && !detail.childElementCount) remplirDetail(detail, res);
        detail.hidden = ouvert;
      }
    }, [
      el("span", { "class": "rang", text: rang === null ? "–" : String(rang) }),
      el("span", { "class": "nom" }, [el("strong", { text: c.nom }), el("small", { text: c.parti })]),
      el("span", { "class": "jauge", "aria-hidden": "true", title: "Fourchette " + it.min + " à " + it.max + " %" }, [
        el("i", { "class": "fourchette", style: "left:" + it.min + "%;width:" + Math.max(0, it.max - it.min) + "%" }),
        el("span", { "class": "remplissage", style: "width:" + res.score + "%" })
      ]),
      el("span", { "class": "score", text: res.score + " %" })
    ]);
    bouton.insertAdjacentHTML("beforeend", CHEVRON);
    bouton.appendChild(fiab);
    if (rouges) bouton.appendChild(rouges);
    return el("li", { "class": "resultat" + (rang === 1 ? " premier" : "") }, [bouton, detail]);
  }

  var MARQUES_NIVEAU = { secondaire: " (secondaire)", important: " ★", essentiel: " · ligne rouge" };
  function remplirDetail(conteneur, res) {
    var c = res.candidat;
    conteneur.appendChild(el("p", { "class": "resume", text: c.resume }));
    conteneur.appendChild(el("p", { "class": "chiffres" }, [
      el("span", null, ["Score ", el("b", { text: res.score + " %" })]),
      el("span", null, ["Fourchette ", el("b", { text: res.intervalle.min + "–" + res.intervalle.max + " %" })]),
      el("span", null, ["Accord sur les sujets connus ", el("b", { text: res.accordConnu === null ? "aucun sujet connu" : res.accordConnu + " %" })]),
      el("span", null, ["Couverture ", el("b", { text: res.couverture + " %" })])
    ]));

    conteneur.appendChild(el("h3", { text: "Accord par thème" }));
    conteneur.appendChild(el("div", { "class": "par-theme" }, D.themes.map(function (t) {
      var v = res.themes[t.id];
      if (!v) return null;
      var p = v.accord;
      return el("div", null, [
        el("span", null, [t.nom, el("small", { text: v.connues + " sujet" + (v.connues > 1 ? "s" : "") + " connu" + (v.connues > 1 ? "s" : "") + " sur " + v.repondues })]),
        el("span", { "class": "mini" }, [p === null ? null : el("i", { style: "width:" + p + "%" })]),
        el("b", { "class": p === null ? "vide" : null, text: p === null ? "Positions inconnues" : p + " %" })
      ]);
    })));

    conteneur.appendChild(el("h3", { text: "Sujet par sujet" }));
    conteneur.appendChild(el("div", { "class": "legende-piste" }, [
      el("span", null, [el("i", { "class": "l-vous-piste" }), "Vous"]),
      el("span", null, [el("i", { "class": "l-lui" }), c.nom]),
      el("span", null, [el("i", { "class": "l-lui deduit" }), "position déduite"]),
      el("span", { text: "A à gauche, B à droite, comme dans le questionnaire" })
    ]));
    conteneur.appendChild(el("ul", { "class": "sujets-detail" }, res.details.map(function (d) {
      var q = questionsParId[d.question];
      var textes = textesAffiches(q);
      var info = "A : " + textes[0] + "\nB : " + textes[1];
      var vous = versIndex(q.id, d.reponse);
      var droite, precision = null;
      if (d.position === null) {
        droite = el("span", { "class": "inconnue", text: "Position inconnue (compte pour 50 %)" });
      } else {
        var lui = versIndex(q.id, d.position);
        droite = el("div", { "class": "piste", role: "img",
          "aria-label": "Vous : " + LIBELLES_ECHELLE[vous] + ". " + c.nom + " : " + LIBELLES_ECHELLE[lui] + (d.deduit ? " (déduite)" : "") });
        for (var i = 0; i < 5; i++) droite.appendChild(el("span", { "class": "cran", style: "left:calc(10px + " + i + " * (100% - 20px) / 4)" }));
        droite.appendChild(el("span", { "class": "marque lui" + (d.deduit ? " deduit" : ""), style: "left:calc(10px + " + lui + " * (100% - 20px) / 4)" }));
        droite.appendChild(el("span", { "class": "marque vous" + (lui === vous ? " ensemble" : ""), style: "left:calc(10px + " + vous + " * (100% - 20px) / 4)" }));
        precision = el("small", null, [
          d.ligneRouge ? el("span", { "class": "alerte-rouge", text: "Ligne rouge franchie. " }) : null,
          d.deduit ? "Position déduite. " : (d.note ? d.note + " " : ""),
          lienSur(d.source) ? el("a", { href: lienSur(d.source), target: "_blank", rel: "noopener noreferrer", text: "Source ↗" }) : null
        ]);
      }
      return el("li", { "class": "sujet-ligne" + (d.ligneRouge ? " rouge" : ""), title: info }, [
        el("span", { "class": "titre-sujet" }, [q.titre, MARQUES_NIVEAU[d.niveau] || "", precision]),
        droite
      ]);
    })));
    conteneur.appendChild(el("p", { "class": "lien-site" }, [
      lienSur(c.site) ? el("a", { href: lienSur(c.site), target: "_blank", rel: "noopener noreferrer", text: "Site de campagne " + de(c.nom) + " ↗" }) : "Pas de site de campagne trouvé",
      " · positions mises à jour le " + c.miseAJour.split("-").reverse().join("/")
    ]));
  }

  // ---------- Carte politique ----------
  var SVGNS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, texte) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (texte !== undefined) n.textContent = texte;
    return n;
  }
  function coordTexte(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ","); }

  function rendreCarte(reps, opts) {
    var m = Score.carte(D, reps, opts);
    var T = 420, M = 34, L = T - 2 * M;
    function px(x) { return M + (x + 1) / 2 * L; }
    function py(y) { return M + (1 - y) / 2 * L; }
    var zone = $("carte");
    zone.innerHTML = "";
    var s = svg("svg", { viewBox: "0 0 " + T + " " + T, role: "group", "aria-label": "Carte politique : économie à l'horizontale, société à la verticale" });
    // Cadre, repères à ±0,5 et axes.
    s.appendChild(svg("rect", { x: M, y: M, width: L, height: L, rx: 10, "class": "fond-carte" }));
    [-0.5, 0.5].forEach(function (g) {
      s.appendChild(svg("line", { x1: px(g), x2: px(g), y1: M, y2: M + L, "class": "grille" }));
      s.appendChild(svg("line", { y1: py(g), y2: py(g), x1: M, x2: M + L, "class": "grille" }));
    });
    s.appendChild(svg("line", { x1: px(0), x2: px(0), y1: M, y2: M + L, "class": "axe-carte" }));
    s.appendChild(svg("line", { y1: py(0), y2: py(0), x1: M, x2: M + L, "class": "axe-carte" }));
    s.appendChild(svg("text", { x: T / 2, y: 22, "class": "pole", "text-anchor": "middle" }, "Conservateur"));
    s.appendChild(svg("text", { x: T / 2, y: T - 10, "class": "pole", "text-anchor": "middle" }, "Progressiste"));
    s.appendChild(svg("text", { x: 0, y: 0, "class": "pole", "text-anchor": "middle", transform: "translate(20 " + T / 2 + ") rotate(-90)" }, "Plus d'État"));
    s.appendChild(svg("text", { x: 0, y: 0, "class": "pole", "text-anchor": "middle", transform: "translate(" + (T - 20) + " " + T / 2 + ") rotate(90)" }, "Plus de marché"));

    // Regroupe les candidats placés au même endroit (moins de 7 px d'écart).
    var places = m.candidats.filter(function (c) { return c.place; });
    var groupes = [];
    places.forEach(function (c) {
      var X = px(c.x), Y = py(c.y);
      var g = groupes.find(function (g) { return Math.hypot(g.X - X, g.Y - Y) < 7; });
      if (g) g.membres.push(c); else groupes.push({ X: X, Y: Y, membres: [c] });
    });
    var boites = [];
    var points = groupes.map(function (g) { return [g.X, g.Y]; });
    var u = m.utilisateur;
    if (u.place) points.push([px(u.x), py(u.y)]);
    function chevauche(b) {
      if (b.x < 2 || b.y < 2 || b.x + b.w > T - 2 || b.y + b.h > T - 2) return true;
      if (boites.some(function (a) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; })) return true;
      return points.some(function (p) { return p[0] > b.x - 5 && p[0] < b.x + b.w + 5 && p[1] > b.y - 5 && p[1] < b.y + b.h + 5; });
    }
    // Place l'étiquette au plus près du point sans chevaucher une autre étiquette ni un point ;
    // si elle doit s'éloigner, un trait fin la relie à son point.
    function placerEtiquette(X, Y, texte, classe) {
      var w = texte.length * 6.3 + 4, h = 13;
      var choix = null, loin = false;
      for (var e = 0; e <= 36 && !choix; e += 12) {
        var essais = [[9 + e, -h / 2], [-9 - w - e, -h / 2], [-w / 2, -9 - h - e], [-w / 2, 9 + e],
          [9 + e, -h - 4 - e], [9 + e, 4 + e], [-9 - w - e, -h - 4 - e], [-9 - w - e, 4 + e]];
        for (var i = 0; i < essais.length && !choix; i++) {
          var b = { x: X + essais[i][0], y: Y + essais[i][1], w: w, h: h };
          if (!chevauche(b)) { choix = b; loin = e > 0; }
        }
      }
      if (!choix) choix = { x: Math.min(X + 9, T - w - 2), y: Y - h / 2, w: w, h: h };
      boites.push(choix);
      var g = svg("g", {});
      if (loin) {
        var cx = Math.max(choix.x, Math.min(X, choix.x + w)), cy = Math.max(choix.y, Math.min(Y, choix.y + h));
        g.appendChild(svg("line", { x1: X, y1: Y, x2: cx, y2: cy, "class": "rappel" }));
      }
      g.appendChild(svg("text", { x: choix.x + 2, y: choix.y + h - 3, "class": classe }, texte));
      return g;
    }

    // Infobulle visuelle ; les lecteurs d'écran ont déjà le même texte dans l'aria-label du point.
    var info = el("div", { "class": "info-carte", hidden: true, "aria-hidden": "true" });
    function montrer(texte, X, Y) {
      info.textContent = texte;
      info.hidden = false;
      // Près des bords, l'infobulle s'aligne sur le point au lieu de se centrer, pour rester dans la carte.
      info.className = "info-carte" + (X < T * 0.3 ? " a-gauche" : X > T * 0.7 ? " a-droite" : "") + (Y < T * 0.25 ? " en-dessous" : "");
      info.style.left = (X / T * 100) + "%";
      info.style.top = (Y / T * 100) + "%";
    }
    function cacher() { info.hidden = true; }

    var calque = svg("g", {});
    var etiquettes = svg("g", { "aria-hidden": "true" });
    if (u.place) etiquettes.appendChild(placerEtiquette(px(u.x), py(u.y), "Vous", "etiquette vous"));
    groupes.forEach(function (g) {
      var texte = g.membres.map(function (c) { return nomCourt(c.candidat.nom); }).join(", ");
      var desc = g.membres.map(function (c) {
        return c.candidat.nom + " : économie " + coordTexte(c.x) + ", société " + coordTexte(c.y);
      }).join(" · ");
      var point = svg("g", { tabindex: "0", role: "img", "aria-label": desc, "class": "point-carte" });
      point.appendChild(svg("circle", { cx: g.X, cy: g.Y, r: 14, "class": "cible" }));
      point.appendChild(svg("circle", { cx: g.X, cy: g.Y, r: 5.5, "class": "candidat" }));
      ["mouseenter", "focus"].forEach(function (ev) { point.addEventListener(ev, function () { montrer(desc, g.X, g.Y); }); });
      ["mouseleave", "blur"].forEach(function (ev) { point.addEventListener(ev, cacher); });
      calque.appendChild(point);
      etiquettes.appendChild(placerEtiquette(g.X, g.Y, texte, "etiquette"));
    });
    if (u.place) {
      var X = px(u.x), Y = py(u.y);
      var vous = svg("g", { tabindex: "0", role: "img", "aria-label": "Vous : économie " + coordTexte(u.x) + ", société " + coordTexte(u.y), "class": "point-carte" });
      vous.appendChild(svg("circle", { cx: X, cy: Y, r: 14, "class": "cible" }));
      vous.appendChild(svg("rect", { x: X - 7, y: Y - 7, width: 14, height: 14, rx: 2, transform: "rotate(45 " + X + " " + Y + ")", "class": "vous" }));
      var dv = "Vous : économie " + coordTexte(u.x) + ", société " + coordTexte(u.y);
      ["mouseenter", "focus"].forEach(function (ev) { vous.addEventListener(ev, function () { montrer(dv, X, Y); }); });
      ["mouseleave", "blur"].forEach(function (ev) { vous.addEventListener(ev, cacher); });
      calque.appendChild(vous);
    }
    s.appendChild(calque);
    s.appendChild(etiquettes);
    // Le cadre a exactement la taille du dessin : les positions en % de l'infobulle tombent juste.
    zone.appendChild(el("div", { "class": "plan-carte" }, [s, info]));
    zone.appendChild(el("p", { "class": "legende-carte" }, [
      el("span", null, [el("i", { "class": "l-vous" }), "Vous"]),
      el("span", null, [el("i", { "class": "l-cand" }), "Candidat (touchez, survolez ou parcourez au clavier pour le détail)"])
    ]));

    var absents = m.candidats.filter(function (c) { return !c.place; }).map(function (c) { return c.candidat.nom; });
    $("carte-absents").textContent = (u.place ? "" : "Répondez à au moins 3 sujets de chaque axe pour apparaître sur la carte. ") +
      (absents.length ? "Non placés, faute de positions connues sur assez de sujets de chaque axe : " + absents.join(", ") + "." : "");

    var lignes = [{ nom: "Vous", x: u.x, y: u.y, nx: u.nx, ny: u.ny, place: u.place }].concat(m.candidats.map(function (c) {
      return { nom: c.candidat.nom, x: c.x, y: c.y, nx: c.nx, ny: c.ny, place: c.place };
    }));
    var tab = el("table", { "class": "tableau" }, [
      el("thead", null, [el("tr", null, ["", "Économie (−1 plus d'État, +1 plus de marché)", "Société (−1 progressiste, +1 conservateur)", "Sujets connus"].map(function (h) { return el("th", { text: h, scope: "col" }); }))]),
      el("tbody", null, lignes.map(function (l) {
        return el("tr", { "class": l.place ? null : "non-place" }, [
          el("th", { scope: "row", text: l.nom }),
          el("td", { text: l.x === null ? "–" : coordTexte(l.x) }),
          el("td", { text: l.y === null ? "–" : coordTexte(l.y) }),
          el("td", { text: l.nx + " + " + l.ny + " sur " + (m.axes.eco.length + m.axes.soc.length) + (l.place ? "" : " (non placé)") })
        ]);
      }))
    ]);
    $("carte-tableau").innerHTML = "";
    $("carte-tableau").appendChild(tab);
  }

  $("btn-effacer-tout").addEventListener("click", function () { effacerTout("conf-etat"); });
  $("btn-effacer-tout-methode").addEventListener("click", function () { effacerTout("conf-etat-methode"); });
  $("btn-modifier").addEventListener("click", function () { etat.index = 0; sauver(); aller("questionnaire"); });
  var attente = null;
  $("btn-recommencer").addEventListener("click", function () {
    var b = this;
    if (attente) {
      clearTimeout(attente); attente = null; b.textContent = "Recommencer";
      effacer(); aller("questionnaire");
      return;
    }
    b.textContent = "Cliquez encore pour effacer vos réponses";
    attente = setTimeout(function () { attente = null; b.textContent = "Recommencer"; }, 4000);
  });

  // ---------- Démarrage ----------
  document.querySelectorAll("[data-maj]").forEach(function (n) { n.textContent = D.miseAJour; });
  document.querySelectorAll("[data-nb-questions]").forEach(function (n) { n.textContent = D.questions.length; });
  document.querySelectorAll("[data-nb-candidats]").forEach(function (n) { n.textContent = D.candidats.length; });
  document.querySelectorAll("[data-nb-themes]").forEach(function (n) { n.textContent = D.themes.length; });
  document.querySelectorAll("[data-tirages]").forEach(function (n) { n.textContent = Score.TIRAGES; });
  ["eco", "soc"].forEach(function (axe) {
    var n = $("axe-" + axe);
    if (n) n.textContent = D.questions.filter(function (q) { return q.axe === axe; }).map(function (q) { return q.titre.charAt(0).toLowerCase() + q.titre.slice(1); }).join(", ");
  });
  // Rien n'est écrit sur l'appareil tant que la personne n'a pas commencé.
  if (aDesDonnees()) sauver();
  afficher(location.hash.slice(1) || "accueil");
})();
