// Padrinho Rapido: DEMO risk model, used only until the real model.js (LightGBM, week 3) is added to the site.
// It is NOT the trained model. It combines group averages measured in week 1 on the competition data
// (share of animals still waiting after 100 days, by age, photos, type, fee and group size) with a few
// small assumed effects (description length, breed, care). Same interface as model.js: predict(form).
(function (root) {
  "use strict";
  var BASE = 0.28; // share of profiles not adopted after 100 days (week 1)

  function logit(p) { return Math.log(p / (1 - p)); }
  function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
  function num(v) { var x = Number(v); return isFinite(x) && x > 0 ? x : 0; }
  function shift(p) { return logit(p) - logit(BASE); }

  function predict(f) {
    var age = num(f.Age), photos = num(f.PhotoAmt), qty = Math.max(1, num(f.Quantity));
    var words = String(f.Description || "").trim() === "" ? 0 : String(f.Description).trim().split(/\s+/u).length;
    var z = 0;
    // Measured in week 1 (approximate in-between values for the groups not reported).
    z += shift(age <= 2 ? 0.167 : age <= 6 ? 0.30 : age <= 12 ? 0.426 : age <= 36 ? 0.428 : 0.34);
    z += shift(photos === 0 ? 0.625 : photos <= 2 ? 0.36 : photos <= 5 ? 0.25 : 0.185);
    z += shift(Number(f.Type) === 2 ? 0.26 : 0.297);
    z += shift(num(f.Fee) > 0 ? 0.309 : 0.275);
    z += shift(qty >= 5 ? 0.379 : qty >= 2 ? 0.31 : 0.275);
    // Assumed, small.
    z += words === 0 ? 0.30 : words < 12 ? 0.15 : words > 30 ? -0.10 : 0;
    z += Number(f.Breed1) === 307 || num(f.Breed2) > 0 ? 0.12 : -0.15;
    [f.Vaccinated, f.Dewormed, f.Sterilized].forEach(function (c) { z += Number(c) === 1 ? -0.05 : Number(c) === 3 ? 0.04 : 0; });
    var p = sigmoid(logit(BASE) + 0.75 * z); // shrink: the group effects overlap
    p = Math.min(0.95, Math.max(0.02, p));
    return { risk: p, rawRisk: p };
  }

  root.PadrinhoDemoModel = { predict: predict, version: "demo", isDemo: true };
})(typeof globalThis !== "undefined" ? globalThis : this);
