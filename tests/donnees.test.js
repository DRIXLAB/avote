// Vérifie les données et le calcul de score : node tests/donnees.test.js
const assert = require("assert");
const path = require("path");
const { charger, generer } = require("../scripts/construire.js");
const fs = require("fs");

// 1. Les fichiers de donnees/ sont valides et app/data.js est à jour.
const D = charger();
const publie = fs.readFileSync(path.join(__dirname, "../app/data.js"), "utf8");
assert.strictEqual(publie, generer(D), "app/data.js n'est pas à jour : lancez node scripts/construire.js");
const Score = require("../app/score.js");

// 2. Neutralité : aucune question ne cite un candidat, un parti ou une mesure emblématique.
const interdits = ["zucman", "frexit", "vie république", "vie republique", "priorité nationale", "préférence nationale",
  "remigration", "avenir en commun", "insoumis", "rassemblement national", "reconquête", "renaissance", "horizons",
  "républicains", "écologistes", "communiste", "patriotes", "debout", "nouvelle énergie", "place publique"];
D.candidats.forEach(c => c.nom.replace(/\(.*\)/, "").split(/\s+/)
  .filter(m => m.length > 3 && /^[A-ZÉ]/.test(m)).forEach(m => interdits.push(m.toLowerCase())));
D.questions.forEach(q => {
  const texte = [q.titre, q.a, q.b, q.aide || ""].join(" ").toLowerCase();
  interdits.forEach(mot => assert(!texte.includes(mot), q.id + " : la question contient « " + mot + " »"));
  // Symétrie : les deux propositions ont une longueur comparable.
  const ratio = Math.max(q.a.length, q.b.length) / Math.min(q.a.length, q.b.length);
  assert(ratio < 2.2, q.id + " : propositions trop déséquilibrées en longueur (" + ratio.toFixed(1) + ")");
});

// 3. Calcul.
const reps = (c) => Object.fromEntries(Object.entries(c.positions).map(([k, p]) => [k, { valeur: p.valeur }]));
const cible = D.candidats.find(c => c.id === "melenchon");
let res = Score.calculer(D, reps(cible));
assert.strictEqual(res[0].candidat.id, "melenchon", "le profil identique arrive premier");
assert.strictEqual(res[0].accordConnu, 100);

// Position inconnue = neutre (50 %), jamais un avantage ni une pénalité.
const jeu = { questions: [{ id: "a", theme: "t" }, { id: "b", theme: "t" }], candidats: [
  { id: "x", nom: "X", positions: { a: { valeur: 2, statut: "sourcee" } } },
  { id: "y", nom: "Y", positions: { a: { valeur: 2, statut: "sourcee" }, b: { valeur: 2, statut: "deduite" } } },
  { id: "z", nom: "Z", positions: {} }] };
res = Score.calculer(jeu, { a: { valeur: 2 }, b: { valeur: -2 } });
const par = Object.fromEntries(res.map(r => [r.candidat.id, r]));
assert.strictEqual(par.x.score, 75, "accord 100 % + inconnu 50 % = 75 %");
assert.strictEqual(par.x.couverture, 50);
assert.strictEqual(par.y.score, 50, "accord 100 % + désaccord 0 % = 50 %");
assert.strictEqual(par.z.score, 50);
assert.strictEqual(par.z.classe, false, "sans position connue, pas de classement");
assert.strictEqual(par.z.accordConnu, null);
assert.strictEqual(res[res.length - 1].candidat.id, "z", "les non classés viennent après");
// Exclure les positions déduites : b devient inconnue pour Y.
res = Score.calculer(jeu, { a: { valeur: 2 }, b: { valeur: -2 } }, { sansDeduites: true });
assert.strictEqual(res.find(r => r.candidat.id === "y").score, 75);
// Poids d'un sujet important.
res = Score.calculer(jeu, { a: { valeur: 2, important: true }, b: { valeur: -2 } });
assert.strictEqual(res.find(r => r.candidat.id === "y").score, 67);
// Accord
assert.strictEqual(Score.accord(2, -2), 0);
assert.strictEqual(Score.accord(1, 0), 0.75);

// 4. Couverture par candidat (information).
const nq = D.questions.length;
D.candidats.forEach(c => {
  const p = Object.values(c.positions);
  const s = p.filter(x => x.statut === "sourcee").length;
  console.log(c.nom.padEnd(36), String(p.length).padStart(2) + "/" + nq, "positions,", String(s).padStart(2), "sourcées");
});
console.log("OK");
