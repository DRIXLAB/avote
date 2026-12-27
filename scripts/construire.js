#!/usr/bin/env node
/*
 * Construit docs/data.js à partir des fichiers de donnees/ et vérifie leur cohérence.
 *
 *   node scripts/construire.js            vérifie les données puis régénère docs/data.js
 *   node scripts/construire.js --verifier vérifie seulement, et échoue si docs/data.js n'est pas à jour
 *
 * docs/data.js est chargé par une simple balise <script>, ce qui permet d'ouvrir l'application
 * sans serveur (file://) : c'est pourquoi on génère un fichier JavaScript plutôt que de lire
 * les JSON depuis le navigateur.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const RACINE = path.join(__dirname, "..");
const DOSSIER = path.join(RACINE, "donnees");
const SORTIE = path.join(RACINE, "docs", "data.js");
const VALEURS = [-2, -1, 0, 1, 2];
const STATUTS = ["sourcee", "deduite"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
  "septembre", "octobre", "novembre", "décembre"];

function lireJSON(fichier) {
  try {
    return JSON.parse(fs.readFileSync(fichier, "utf8"));
  } catch (e) {
    throw new Error(path.relative(RACINE, fichier) + " : JSON invalide (" + e.message + ")");
  }
}

function dateFr(iso) {
  const [a, m, j] = iso.split("-").map(Number);
  return (j === 1 ? "1er" : j) + " " + MOIS[m - 1] + " " + a;
}

/** Lit et valide toutes les données ; renvoie l'objet à publier ou lève une erreur listant les problèmes. */
function charger() {
  const erreurs = [];
  const err = (m) => erreurs.push(m);
  const { themes, questions } = lireJSON(path.join(DOSSIER, "questions.json"));

  const idsThemes = new Set();
  themes.forEach((t) => {
    if (!t.id || !t.nom) err("questions.json : thème sans id ou sans nom");
    if (idsThemes.has(t.id)) err("questions.json : thème en double « " + t.id + " »");
    idsThemes.add(t.id);
  });
  const idsQuestions = new Set();
  questions.forEach((q) => {
    if (!/^[a-z0-9]+$/.test(q.id || "")) err("questions.json : identifiant invalide « " + q.id + " »");
    if (idsQuestions.has(q.id)) err("questions.json : question en double « " + q.id + " »");
    idsQuestions.add(q.id);
    if (!idsThemes.has(q.theme)) err("question " + q.id + " : thème inconnu « " + q.theme + " »");
    ["titre", "a", "b"].forEach((k) => { if (!q[k]) err("question " + q.id + " : champ « " + k + " » manquant"); });
    // Contexte facultatif : un texte factuel, et les arguments avancés pour chacune des deux propositions.
    if (q.contexte !== undefined && typeof q.contexte !== "string") err("question " + q.id + " : « contexte » doit être un texte");
    if (q.arguments !== undefined && !(q.arguments && q.arguments.a && q.arguments.b))
      err("question " + q.id + " : « arguments » doit contenir un texte pour a et pour b");
    // Carte politique : axe « eco » (gauche ↔ droite) ou « soc » (progressiste ↔ conservateur),
    // sens = 1 si la proposition b est du côté droite / conservateur, -1 sinon.
    if (q.axe !== undefined || q.sens !== undefined) {
      if (!["eco", "soc"].includes(q.axe)) err("question " + q.id + " : axe inconnu « " + q.axe + " » (eco ou soc)");
      if (q.sens !== 1 && q.sens !== -1) err("question " + q.id + " : sens doit valoir 1 ou -1");
    }
  });
  themes.forEach((t) => { if (!questions.some((q) => q.theme === t.id)) err("thème sans question : " + t.id); });
  // Le questionnaire avance thème par thème : les questions doivent suivre l'ordre des thèmes, sans s'entremêler.
  const ordre = themes.map((t) => t.id);
  questions.forEach((q, i) => {
    if (i && ordre.indexOf(q.theme) < ordre.indexOf(questions[i - 1].theme))
      err("question " + q.id + " : placée après une question d'un thème suivant (regrouper les questions par thème, dans l'ordre des thèmes)");
  });

  const dossierCandidats = path.join(DOSSIER, "candidats");
  const candidats = fs.readdirSync(dossierCandidats).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const c = lireJSON(path.join(dossierCandidats, f));
    const ou = "candidats/" + f;
    if (c.id + ".json" !== f) err(ou + " : l'id « " + c.id + " » ne correspond pas au nom du fichier");
    ["nom", "parti", "resume", "miseAJour"].forEach((k) => { if (!c[k]) err(ou + " : champ « " + k + " » manquant"); });
    if (c.site && !/^https:\/\/[^\s"<>]+$/.test(c.site)) err(ou + " : le site doit commencer par https://");
    if (c.miseAJour && !/^\d{4}-\d{2}-\d{2}$/.test(c.miseAJour)) err(ou + " : miseAJour doit être au format AAAA-MM-JJ");
    Object.entries(c.positions || {}).forEach(([q, p]) => {
      const o = ou + ", " + q;
      if (!idsQuestions.has(q)) err(o + " : question inconnue");
      if (!VALEURS.includes(p.valeur)) err(o + " : valeur hors échelle (" + p.valeur + "), attendu -2, -1, 0, 1 ou 2");
      if (!STATUTS.includes(p.statut)) err(o + " : statut « " + p.statut + " » invalide, attendu sourcee ou deduite");
      if (p.statut === "sourcee" && !p.source && !p.note) err(o + " : une position sourcée doit avoir une source ou une note");
      if (p.source && !/^https:\/\/[^\s"<>]+$/.test(p.source)) err(o + " : source invalide « " + p.source + " » (adresse https:// attendue)");
      if (p.date && !/^\d{4}-\d{2}-\d{2}$/.test(p.date)) err(o + " : date au format AAAA-MM-JJ attendue");
      Object.keys(p).forEach((k) => {
        if (!["valeur", "statut", "source", "note", "date"].includes(k)) err(o + " : champ inconnu « " + k + " »");
      });
    });
    return c;
  });
  if (erreurs.length) throw new Error("Données invalides :\n - " + erreurs.join("\n - "));

  const derniere = candidats.map((c) => c.miseAJour).sort().pop();
  return { miseAJour: dateFr(derniere), themes, questions, candidats };
}

function generer(donnees) {
  return "/*\n" +
    " * FICHIER GÉNÉRÉ par scripts/construire.js à partir du dossier donnees/ : ne pas le modifier à la main.\n" +
    " * Pour mettre à jour une position, une question ou un candidat, voir donnees/LISEZMOI.md.\n" +
    " */\n" +
    "window.AVOTE_DATA = " + JSON.stringify(donnees, null, 1) + ";\n";
}

function main() {
  const verifier = process.argv.includes("--verifier");
  let donnees;
  try {
    donnees = charger();
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  const contenu = generer(donnees);
  const actuel = fs.existsSync(SORTIE) ? fs.readFileSync(SORTIE, "utf8") : "";
  if (verifier) {
    if (actuel !== contenu) {
      console.error("docs/data.js n'est pas à jour : lancez « node scripts/construire.js ».");
      process.exit(1);
    }
    console.log("Données valides et docs/data.js à jour.");
    return;
  }
  fs.writeFileSync(SORTIE, contenu);
  const nb = donnees.candidats.reduce((n, c) => n + Object.keys(c.positions).length, 0);
  console.log("docs/data.js régénéré : " + donnees.questions.length + " questions, " +
    donnees.candidats.length + " candidats, " + nb + " positions (mise à jour : " + donnees.miseAJour + ").");
}

if (require.main === module) main();
module.exports = { charger, generer };
