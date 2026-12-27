// Vérifie les données et le calcul de score : node tests/donnees.test.js
const assert = require("assert");
const path = require("path");
const { charger, generer } = require("../scripts/construire.js");
const fs = require("fs");

// 1. Les fichiers de donnees/ sont valides et docs/data.js est à jour.
const D = charger();
const publie = fs.readFileSync(path.join(__dirname, "../docs/data.js"), "utf8");
assert.strictEqual(publie, generer(D), "docs/data.js n'est pas à jour : lancez node scripts/construire.js");
const Score = require("../docs/score.js");

// Sécurité : tous les liens publiés sont des adresses https (jamais javascript:, data:…).
D.candidats.forEach(c => {
  const liens = [c.site].concat(Object.values(c.positions).map(x => x.source)).filter(Boolean);
  liens.forEach(u => assert.ok(/^https:\/\/[^\s"<>]+$/.test(u), c.id + " : lien non https « " + u + " »"));
});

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
  // Contexte : présent partout, arguments de longueur comparable pour ne favoriser aucun camp.
  assert(q.contexte && q.arguments, q.id + " : contexte ou arguments manquants");
  const ra = Math.max(q.arguments.a.length, q.arguments.b.length) / Math.min(q.arguments.a.length, q.arguments.b.length);
  assert(ra < 1.6, q.id + " : arguments trop déséquilibrés en longueur (" + ra.toFixed(1) + ")");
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

// Niveaux d'importance : secondaire ×0,5, essentiel ×3 ; l'ancien champ « important » reste compris.
res = Score.calculer(jeu, { a: { valeur: 2, niveau: "secondaire" }, b: { valeur: -2 } });
assert.strictEqual(res.find(r => r.candidat.id === "y").score, 33, "(0,5×100 + 1×0) / 1,5");
res = Score.calculer(jeu, { a: { valeur: 2, niveau: "essentiel" }, b: { valeur: -2 } });
assert.strictEqual(res.find(r => r.candidat.id === "y").score, 75);
// Ligne rouge : sujet essentiel où le candidat est de l'autre côté.
res = Score.calculer(jeu, { a: { valeur: 2 }, b: { valeur: -2, niveau: "essentiel" } }, { lignesRouges: true });
const y = res.find(r => r.candidat.id === "y");
assert.deepStrictEqual(y.lignesRouges, [{ question: "b", deduit: true }]);
assert.strictEqual(y.ecarte, true);
assert.strictEqual(res.find(r => r.candidat.id === "x").ecarte, false, "position inconnue : pas de ligne rouge");
const jeu3 = { questions: [{ id: "a", theme: "t" }, { id: "b", theme: "t" }], candidats: [
  { id: "p", nom: "P", positions: { a: { valeur: 2, statut: "sourcee" }, b: { valeur: 2, statut: "sourcee" } } },
  { id: "q", nom: "Q", positions: { a: { valeur: -2, statut: "sourcee" }, b: { valeur: 0, statut: "sourcee" } } }] };
res = Score.calculer(jeu3, { a: { valeur: 2 }, b: { valeur: -2, niveau: "essentiel" } }, { lignesRouges: true });
assert.deepStrictEqual(res.map(r => r.candidat.id), ["q", "p"], "un candidat écarté passe après les autres classés, même mieux noté");
// Pas de ligne rouge pour une réponse « entre les deux ».
res = Score.calculer(jeu, { a: { valeur: 0, niveau: "essentiel" } }, { lignesRouges: true });
assert(res.every(r => !r.ecarte));

// Poids des thèmes : un thème ignoré ne compte plus ; l'équilibrage donne le même poids à chaque thème.
const jeu2 = { questions: [{ id: "a", theme: "t1" }, { id: "b", theme: "t1" }, { id: "c", theme: "t2" }], candidats: [
  { id: "x", nom: "X", positions: { a: { valeur: 2, statut: "sourcee" }, b: { valeur: 2, statut: "sourcee" }, c: { valeur: -2, statut: "sourcee" } } }] };
const r2 = { a: { valeur: 2 }, b: { valeur: 2 }, c: { valeur: 2 } };
assert.strictEqual(Score.calculer(jeu2, r2)[0].score, 67);
assert.strictEqual(Score.calculer(jeu2, r2, { poidsThemes: { t2: 0 } })[0].score, 100);
assert.strictEqual(Score.calculer(jeu2, r2, { equilibrerThemes: true })[0].score, 50);

// Fourchette : inconnue entre 0 et 100 %, déduite décalée d'un cran au plus.
res = Score.calculer(jeu, { a: { valeur: 2 }, b: { valeur: -2 } });
assert.deepStrictEqual(res.find(r => r.candidat.id === "x").intervalle, { min: 50, max: 100 });
assert.deepStrictEqual(res.find(r => r.candidat.id === "y").intervalle, { min: 50, max: 63 });
// Réponse « entre les deux » : une position inconnue ne peut pas descendre sous 50 % d'accord.
res = Score.calculer(jeu, { a: { valeur: 2 }, b: { valeur: 0 } });
assert.deepStrictEqual(res.find(r => r.candidat.id === "x").intervalle, { min: 75, max: 100 });

// Robustesse : probabilités reproductibles, de somme 1 ; un profil identique est premier dans (presque) tous les tirages.
const rb1 = Score.robustesse(D, reps(cible)), rb2 = Score.robustesse(D, reps(cible));
assert.deepStrictEqual(rb1, rb2, "même graine, même résultat");
const somme = Object.values(rb1.premier).reduce((s, v) => s + v, 0);
assert(Math.abs(somme - 1) < 1e-9, "les probabilités somment à 1");
assert(rb1.premier.melenchon > 0.9);
assert.deepStrictEqual(rb1.methodes, { cityblock: "melenchon", euclidienne: "melenchon", directionnelle: "melenchon" });
// Réponses toutes « entre les deux » : le modèle directionnel ne départage personne et le dit (null).
const neutre = {};
D.questions.forEach(q => { neutre[q.id] = { valeur: 0 }; });
assert.strictEqual(Score.robustesse(D, neutre).methodes.directionnelle, null);

// Carte : axes renseignés, profil identique placé au même point que le candidat.
const axes = D.questions.filter(q => q.axe);
assert(axes.filter(q => q.axe === "eco").length >= 10 && axes.filter(q => q.axe === "soc").length >= 10);
const carte = Score.carte(D, reps(cible));
const pc = carte.candidats.find(c => c.candidat.id === "melenchon");
assert(carte.utilisateur.place && pc.place);
assert(Math.abs(carte.utilisateur.x - pc.x) < 1e-9 && Math.abs(carte.utilisateur.y - pc.y) < 1e-9);

// 4. Couverture par candidat (information).
const nq = D.questions.length;
D.candidats.forEach(c => {
  const p = Object.values(c.positions);
  const s = p.filter(x => x.statut === "sourcee").length;
  console.log(c.nom.padEnd(36), String(p.length).padStart(2) + "/" + nq, "positions,", String(s).padStart(2), "sourcées");
});
console.log("OK");
