// Vérifie la cohérence des données et du calcul de score : node tests/donnees.test.js
const assert = require("assert");
const path = require("path");
global.window = {};
require(path.join(__dirname, "../app/data.js"));
const D = global.window.AVOTE_DATA;
const Score = require(path.join(__dirname, "../app/score.js"));

const qids = new Set(D.questions.map(q => q.id));
const themes = new Set(D.themes.map(t => t.id));
assert.strictEqual(qids.size, D.questions.length, "identifiants de questions en double");
D.questions.forEach(q => {
  assert(themes.has(q.theme), "thème inconnu : " + q.theme);
  assert(q.titre && q.a && q.b, q.id + " : titre ou proposition manquante");
});
D.themes.forEach(t => assert(D.questions.some(q => q.theme === t.id), "thème sans question : " + t.id));

// Neutralité : aucune question ne cite un candidat, un parti ou une mesure emblématique.
const interdits = ["zucman", "frexit", "vie république", "vie republique", "priorité nationale", "préférence nationale",
  "remigration", "avenir en commun", "insoumis", "rassemblement national", "reconquête", "renaissance", "horizons", "républicains", "écologistes", "communiste"];
D.candidats.forEach(c => c.nom.replace(/\(.*\)/, "").split(/\s+/).filter(m => m.length > 3 && /^[A-ZÉ]/.test(m)).forEach(m => interdits.push(m.toLowerCase())));
D.questions.forEach(q => {
  const texte = [q.titre, q.a, q.b, q.aide || ""].join(" ").toLowerCase();
  interdits.forEach(mot => assert(!texte.includes(mot), q.id + " : la question contient « " + mot + " »"));
});
const cids = new Set();
D.candidats.forEach(c => {
  assert(!cids.has(c.id), "candidat en double : " + c.id); cids.add(c.id);
  assert(/^https:\/\//.test(c.site), "site invalide : " + c.id);
  Object.entries(c.pos).forEach(([k, v]) => {
    assert(qids.has(k), c.id + " : question inconnue " + k);
    assert([-2, -1, 0, 1, 2].includes(v), c.id + " : valeur hors échelle pour " + k);
  });
  (c.deduit || []).forEach(k => assert(k in c.pos, c.id + " : " + k + " marquée déduite mais sans position"));
});

// Le calcul : réponses identiques aux positions d'un candidat => il arrive premier.
const cible = D.candidats.find(c => c.id === "melenchon");
const reps = {};
Object.entries(cible.pos).forEach(([k, v]) => reps[k] = { valeur: v, important: false });
const res = Score.calculer(D, reps);
assert.strictEqual(res[0].candidat.id, "melenchon");
assert.strictEqual(res[0].scoreBrut, 100);
// Lissage : un candidat avec une seule position connue reste proche de 50 %.
const un = Score.calculer({ candidats: [{ id: "x", nom: "X", pos: { r62: 2 } }] }, { r62: { valeur: 2 } });
assert(un[0].score > 50 && un[0].score < 70, "lissage : " + un[0].score);
// Accord
assert.strictEqual(Score.accord(2, -2), 0);
assert.strictEqual(Score.accord(1, 0), 0.75);

// Couverture par candidat (information)
D.candidats.forEach(c => {
  const n = Object.keys(c.pos).length, d = (c.deduit || []).length;
  console.log(c.nom.padEnd(36), String(n).padStart(2), "positions,", String(n - d).padStart(2), "sourcées");
});
console.log("OK");
