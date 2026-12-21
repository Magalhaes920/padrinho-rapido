// Padrinho Rapido: pages of the main site (hash router).
// Design v2 (ui-ux-pro-max guidance): plain urgency labels instead of risk jargon, one clear action per screen,
// whole cards clickable, numbered steps for sponsors and shelters.
(function () {
  "use strict";
  var t = PR.t, esc = PR.esc, icon = PR.icon, view = document.getElementById("view");
  var DATA = null;

  function shelter(id) { return DATA.shelters.filter(function (x) { return x.id === id; })[0]; }
  function shelterName(id) { var s = shelter(id); return s ? s.name + " · " + s.city : id; }
  function desc(a) { return PR.getLang() === "pt" ? (a.descPt || a.descEn || "") : (a.descEn || ""); }
  var URG = { high: ["urgHigh", "alert"], mid: ["urgMid", "clock"], low: ["urgLow", "check"] };
  function urgBadge(p, big) {
    var lv = PR.level(p);
    return '<span class="urg urg-' + lv + (big ? " urg-big" : "") + '">' + icon(URG[lv][1], big ? 18 : 15) + esc(t(URG[lv][0])) + '</span>';
  }
  function chance(p) {
    return '<div class="chance"><div class="bar" aria-hidden="true"><i class="bar-' + PR.level(p) + '" style="width:' + Math.round(100 * p) + '%"></i>' +
      '<b class="bar-avg" title="28%"></b></div><p>' + esc(t("chance", { p: PR.pct(p) })) + '</p></div>';
  }
  function subline(a) {
    var f = a.form, parts = [Number(f.Type) === 1 ? t("dog") : t("cat"), PR.ageText(f.Age), PR.sexText(f.Gender)];
    if (Number(f.Quantity) > 1) parts = [Number(f.Type) === 1 ? t("dog") : t("cat"), t("group", { n: f.Quantity }), PR.ageText(f.Age)];
    return parts.join(" · ");
  }
  function sponsorsLine(id) {
    var n = PR.sponsorCount(id);
    return n === 0 ? t("noSponsors") : n === 1 ? t("sponsors1") : t("sponsors", { n: n });
  }
  function card(a) {
    var n = a.form.Name;
    return '<article class="card">' +
      '<div class="card-art">' + PR.portrait(a, 220) + urgBadge(a.risk) + '</div>' +
      '<div class="card-body">' +
        '<h3><a class="card-link" href="#/animal/' + a.id + '">' + esc(n) + '</a></h3>' +
        '<p class="card-sub">' + esc(subline(a)) + '</p>' +
        '<ul class="meta">' +
          '<li>' + icon("clock", 16) + esc(t("waitingCap", { n: a.daysWaiting })) + '</li>' +
          '<li>' + icon("pin", 16) + esc(shelterName(a.shelter)) + '</li>' +
          '<li>' + icon("heart", 16) + esc(sponsorsLine(a.id)) + '</li>' +
        '</ul>' + chance(a.risk) +
        (a.added ? '<p class="tag">' + esc(t("addedTag")) + '</p>' : '') +
        '<a class="btn btn-cta btn-block card-cta" href="#/apadrinhar/' + a.id + '">' + icon("heart", 18) + esc(t("sponsorName", { name: n })) + '</a>' +
      '</div></article>';
  }
  function modelNote() {
    return '<p class="note">' + esc(PR.isDemo() ? t("demoModelNote") : t("realModelNote")) + '</p>';
  }
  function real() { return DATA.animals.filter(function (a) { return !a.added; }); }

  // ---------- Home (editorial: photos first, concrete text, few ornaments) ----------
  function tile(a) {
    var n = a.form.Name, lv = PR.level(a.risk);
    return '<article class="tile">' +
      '<a class="tile-photo" href="#/animal/' + a.id + '" aria-label="' + esc(n) + '">' + PR.portrait(a, 480) + '</a>' +
      (lv === "high" ? '<p class="kicker kicker-high">' + esc(t("urgText")) + '</p>' : '<p class="kicker">' + esc(t(lv === "mid" ? "urgMid" : "urgLow")) + '</p>') +
      '<h3><a href="#/animal/' + a.id + '">' + esc(n) + '</a></h3>' +
      '<p class="tile-sub">' + esc(subline(a)) + '<br>' + esc(t("waitingCap", { n: a.daysWaiting })) + '</p>' +
      '<a class="tile-go" href="#/apadrinhar/' + a.id + '">' + esc(t("sponsorName", { name: n })) + icon("arrow", 16) + '</a>' +
    '</article>';
  }
  function pageHome() {
    var reals = real(), top = reals[0], next = reals.slice(1, 5);
    var what = subline(top);
    var steps = [1, 2, 3].map(function (i) {
      return '<li><span class="num">' + i + '</span><h3>' + esc(t("step" + i + "t")) + '</h3><p>' + esc(t("step" + i)) + '</p></li>';
    }).join("");
    return '<section class="lead-story">' +
        '<a class="lead-photo" href="#/animal/' + top.id + '">' + PR.portrait(top, 480) + '</a>' +
        '<div class="lead-text">' +
          '<p class="kicker kicker-high">' + esc(t("heroCardLabel")) + '</p>' +
          '<h1>' + esc(t("featTitle", { name: top.form.Name, n: top.daysWaiting })) + '</h1>' +
          '<p class="lead">' + esc(t("featText", { what: what, shelter: shelterName(top.shelter) })) + '</p>' +
          '<p class="lead-actions"><a class="btn btn-cta btn-lg" href="#/apadrinhar/' + top.id + '">' + esc(t("sponsorName", { name: top.form.Name })) + '</a>' +
          '<a class="text-link" href="#/animais">' + esc(t("featMore", { n: DATA.animals.length - 1 })) + icon("arrow", 16) + '</a></p>' +
        '</div></section>' +
      '<section aria-labelledby="h-now"><div class="rule-head"><h2 id="h-now">' + esc(t("needNow")) + '</h2>' +
        '<a class="text-link" href="#/animais">' + esc(t("seeAll", { n: DATA.animals.length })) + icon("arrow", 16) + '</a></div>' +
        '<div class="tiles">' + next.map(tile).join("") + '</div></section>' +
      '<section aria-labelledby="h-how"><div class="rule-head"><h2 id="h-how">' + esc(t("howShort")) + '</h2></div><ol class="how">' + steps + '</ol></section>' +
      '<section class="two-col">' +
        '<div><div class="rule-head"><h2>' + esc(t("moneyTitle")) + '</h2></div><ul class="plain">' +
          '<li>' + esc(t("money1")) + '</li><li>' + esc(t("money2")) + '</li><li>' + esc(t("money3")) + '</li></ul>' +
          '<p class="muted">' + esc(t("moneyNote")) + '</p></div>' +
        '<div><div class="rule-head"><h2>' + esc(t("shelterCtaTitle")) + '</h2></div><p>' + esc(t("shelterCtaText")) + '</p>' +
          '<p class="lead-actions"><a class="btn btn-primary" href="#/abrigo">' + esc(t("shelterCtaBtn")) + '</a>' +
          '<a class="text-link" href="#/widget">' + esc(t("shelterCta2")) + icon("arrow", 16) + '</a></p></div>' +
      '</section>' +
      '<section aria-labelledby="h-proof"><div class="rule-head"><h2 id="h-proof">' + esc(t("proofTitle")) + '</h2></div><div class="figures">' +
        '<p><b>58%</b>' + esc(t("stat1")) + '</p>' +
        '<p><b>28%</b>' + esc(t("stat2")) + '</p>' +
        '<p><b>0</b>' + esc(t("stat3")) + '</p>' +
      '</div><p class="note">' + esc(t("statNote")) + '</p>' + modelNote() + '</section>';
  }

  // ---------- List ----------
  var filters = { type: "all", shelter: "all", q: "", urgent: false };
  function filtered() {
    var q = filters.q.trim().toLowerCase();
    return DATA.animals.filter(function (a) {
      if (filters.type === "dog" && Number(a.form.Type) !== 1) return false;
      if (filters.type === "cat" && Number(a.form.Type) !== 2) return false;
      if (filters.shelter !== "all" && a.shelter !== filters.shelter) return false;
      if (filters.urgent && PR.level(a.risk) !== "high") return false;
      if (q && a.form.Name.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function pageList() {
    var seg = [["all", t("all")], ["dog", t("dogs")], ["cat", t("cats")]].map(function (o) {
      return '<button type="button" class="chip' + (filters.type === o[0] ? " on" : "") + '" aria-pressed="' + (filters.type === o[0]) + '" data-type="' + o[0] + '">' + esc(o[1]) + '</button>';
    }).join("");
    var opts = '<option value="all">' + esc(t("allShelters")) + '</option>' + DATA.shelters.map(function (s) {
      return '<option value="' + s.id + '"' + (filters.shelter === s.id ? " selected" : "") + '>' + esc(s.name + " · " + s.city) + '</option>';
    }).join("");
    return '<section><h1>' + esc(t("listTitle")) + '</h1><p class="lead">' + esc(t("listIntro")) + '</p>' +
      '<div class="toolbar" role="search">' +
        '<label class="search"><span class="sr">' + esc(t("searchLabel")) + '</span>' + icon("search", 20) +
          '<input type="search" id="q" placeholder="' + esc(t("searchPh")) + '" value="' + esc(filters.q) + '" autocomplete="off"></label>' +
        '<div class="chips" id="chips" role="group" aria-label="' + esc(t("type")) + '">' + seg +
          '<button type="button" class="chip chip-urg' + (filters.urgent ? " on" : "") + '" aria-pressed="' + filters.urgent + '" id="urgChip">' + icon("alert", 16) + esc(t("onlyUrgent")) + '</button></div>' +
        '<label class="select"><span class="sr">' + esc(t("chooseShelter")) + '</span><select id="shelterSel">' + opts + '</select></label>' +
      '</div>' +
      '<div class="results-head"><p id="count" class="count" role="status"></p><p class="legend">' + esc(t("legend")) + '</p></div>' +
      '<div id="results"></div>' + modelNote() + '</section>';
  }
  function drawResults() {
    var list = filtered();
    document.getElementById("count").textContent = list.length === 1 ? t("count1") : t("count", { n: list.length });
    document.getElementById("results").innerHTML = list.length ? '<div class="grid">' + list.map(card).join("") + '</div>' :
      '<div class="empty panel"><p>' + esc(t("noResults")) + '</p><button type="button" class="btn btn-ghost" id="clearF">' + esc(t("clearFilters")) + '</button></div>';
    var c = document.getElementById("clearF");
    if (c) c.addEventListener("click", function () { filters = { type: "all", shelter: "all", q: "", urgent: false }; render(); });
  }
  function bindList() {
    document.getElementById("chips").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "urgChip") filters.urgent = !filters.urgent; else filters.type = b.dataset.type;
      Array.prototype.forEach.call(this.querySelectorAll("button"), function (x) {
        var on = x.id === "urgChip" ? filters.urgent : x.dataset.type === filters.type;
        x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on));
      });
      drawResults();
    });
    document.getElementById("shelterSel").addEventListener("change", function (e) { filters.shelter = e.target.value; drawResults(); });
    document.getElementById("q").addEventListener("input", function (e) { filters.q = e.target.value; drawResults(); });
    drawResults();
  }

  function find(id) { return DATA.animals.filter(function (a) { return a.id === id; })[0]; }

  // ---------- Profile ----------
  function helpsList(ex) {
    return ex.helps.length ? '<ul class="why">' + ex.helps.map(function (h) {
      return '<li><span>' + esc(h.label) + '</span><b class="down">' + icon("down", 16) + esc(t("lowers", { p: PR.pct(h.p) })) + '</b></li>';
    }).join("") + '</ul>' : '<p class="muted">' + esc(t("noHelps")) + '</p>';
  }
  function pageAnimal(id) {
    var a = find(id); if (!a) return notFound();
    var f = a.form, ex = PR.explain(f), n = f.Name;
    var fixed = ex.fixed.length ? '<details class="more"><summary>' + esc(t("moreFixed")) + '</summary><ul class="why">' + ex.fixed.map(function (x) {
      var d = Math.round(100 * x.d);
      return '<li><span>' + esc(x.label) + '</span><b class="' + (d > 0 ? "up" : "down") + '">' +
        esc(d > 0 ? t("raises", { d: d }) : t("points", { d: d })) + '</b></li>';
    }).join("") + '</ul></details>' : '';
    var facts = [
      [t("fAge"), PR.ageText(f.Age)], [t("fSex"), PR.sexText(f.Gender)], [t("fBreed"), PR.breedText(f.Breed1)],
      [t("fSize"), PR.sizeText(f.MaturitySize)], [t("fFur"), PR.furText(f.FurLength)],
      [t("fVacc"), PR.yesNo(f.Vaccinated)], [t("fDeworm"), PR.yesNo(f.Dewormed)], [t("fSteril"), PR.yesNo(f.Sterilized)],
      [t("fHealth"), PR.healthText(f.Health)], [t("fPhotos"), f.PhotoAmt],
      [t("fFee"), Number(f.Fee) > 0 ? PR.money(f.Fee) : t("free")], [t("fShelter"), shelterName(a.shelter)]
    ].map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join("");
    return '<p class="crumb"><a href="#/animais">' + icon("back", 18) + esc(t("listTitle")) + '</a></p>' +
      '<section class="profile"><div class="profile-art">' + PR.portrait(a, 480) + PR.photoCredit(a) + '</div>' +
      '<div class="profile-main">' + urgBadge(a.risk, true) + '<h1>' + esc(n) + '</h1>' +
        '<p class="card-sub">' + esc(subline(a)) + '</p>' +
        '<ul class="meta meta-lg"><li>' + icon("clock", 18) + esc(t("waitingCap", { n: a.daysWaiting })) + '</li>' +
          '<li>' + icon("pin", 18) + esc(shelterName(a.shelter)) + '</li><li>' + icon("heart", 18) + esc(sponsorsLine(a.id)) + '</li></ul>' +
        '<div class="callout callout-' + PR.level(a.risk) + '"><h2>' + esc(t("whyNeeds")) + '</h2>' + chance(a.risk) +
          '<p>' + esc(t("whyNeedsText", { name: n, p: PR.pct(a.risk) })) + '</p></div>' +
        (desc(a) ? '<blockquote>' + esc(desc(a)) + '</blockquote>' : '') +
        '<div class="sponsor-box"><div><strong>' + esc(t("sponsorName", { name: n })) + '</strong><p class="small muted">' + esc(t("sponsorBoxText")) + '</p></div>' +
          '<a class="btn btn-cta btn-lg" href="#/apadrinhar/' + a.id + '">' + icon("heart", 20) + esc(t("sponsorName", { name: n })) + '</a></div>' +
      '</div></section>' +
      '<section class="two"><div class="panel"><h2>' + esc(t("helpsTitle")) + '</h2><p class="muted small">' + esc(t("whyIntro")) + '</p>' +
        helpsList(ex) + fixed + modelNote() + '</div>' +
      '<div class="panel"><h2>' + esc(t("facts")) + '</h2><dl class="facts">' + facts + '</dl></div></section>' +
      '<div class="sticky-cta"><span><strong>' + esc(n) + '</strong> ' + urgBadge(a.risk) + '</span>' +
        '<a class="btn btn-cta" href="#/apadrinhar/' + a.id + '">' + icon("heart", 18) + esc(t("navSponsor")) + '</a></div>';
  }

  // ---------- Sponsor (numbered steps + live summary) ----------
  var AMOUNTS = [3, 5, 10];
  function pageSponsor(id) {
    var a = find(id); if (!a) return notFound();
    var name = a.form.Name;
    return '<p class="crumb"><a href="#/animal/' + a.id + '">' + icon("back", 18) + esc(name) + '</a></p>' +
      '<h1>' + esc(t("sponsorTitle", { name: name })) + '</h1><p class="lead">' + esc(t("sponsorIntro")) + '</p>' +
      '<section class="sponsor"><form id="sponsorForm" class="panel" novalidate>' +
        '<fieldset class="fs"><legend><span class="num">1</span>' + esc(t("stepAmount")) + '</legend>' +
          '<div class="amounts">' + AMOUNTS.map(function (v, i) {
            return '<label class="amount"><input type="radio" name="amt" value="' + v + '"' + (i === 1 ? " checked" : "") + '><span><b>' + PR.money(v) + '</b> ' + esc(t("perMonth")) + '</span></label>';
          }).join("") +
          '<label class="amount"><input type="radio" name="amt" value="other"><span>' + esc(t("otherAmount")) + '</span></label></div>' +
          '<div class="field other-field" id="otherWrap" hidden><label for="otherAmt">' + esc(t("otherAmount")) + ' ($)</label>' +
            '<input type="number" min="1" max="500" step="1" id="otherAmt" inputmode="numeric" aria-describedby="otherErr">' +
            '<p class="err" id="otherErr" role="alert"></p></div></fieldset>' +
        '<fieldset class="fs"><legend><span class="num">2</span>' + esc(t("stepName")) + '</legend>' +
          '<div class="field"><label for="sponsorName">' + esc(t("yourName").split(" (")[0]) + ' <span class="muted">(' + esc(t("yourNameHint")) + ')</span></label>' +
          '<input type="text" id="sponsorName" maxlength="40" autocomplete="name"></div>' +
          '<div class="field"><label for="sponsorEmail">' + esc(t("emailLabel")) + ' <span class="muted">(' + esc(t("yourNameHint")) + ')</span></label>' +
          '<input type="email" id="sponsorEmail" maxlength="254" autocomplete="email" inputmode="email" aria-describedby="sponsorEmailH sponsorEmailErr">' +
          '<p class="hint" id="sponsorEmailH">' + esc(t("emailHint")) + '</p><p class="err" id="sponsorEmailErr" role="alert"></p></div></fieldset>' +
        '<fieldset class="fs"><legend><span class="num">3</span>' + esc(t("stepConfirm")) + '</legend>' +
          '<div class="sim">' + icon("shield", 18) + '<span>' + esc(t("simNote")) + '</span></div>' +
          '<div class="ts" id="tsSponsor" aria-label="' + esc(t("tsLabel")) + '"></div>' +
          '<button class="btn btn-cta btn-lg btn-block" type="submit" id="confirmBtn"></button><p class="err" id="sendErr" role="alert"></p></fieldset>' +
      '</form>' +
      '<aside class="panel summary" aria-labelledby="h-sum"><h2 id="h-sum">' + esc(t("summary")) + '</h2>' +
        '<div class="sum-pet">' + PR.portrait(a, 96) + '<div><strong>' + esc(name) + '</strong>' + urgBadge(a.risk) + '</div></div>' +
        '<dl class="facts"><dt>' + esc(t("summaryAnimal")) + '</dt><dd>' + esc(name) + '</dd>' +
        '<dt>' + esc(t("fShelter")) + '</dt><dd>' + esc(shelterName(a.shelter)) + '</dd>' +
        '<dt>' + esc(t("amount")) + '</dt><dd id="sumAmt"></dd></dl>' +
        '<h3>' + esc(t("whereMoney")) + '</h3><p class="small muted">' + esc(t("whereMoneyText", { name: name })) + '</p></aside></section>';
  }
  function bindSponsor(id) {
    var form = document.getElementById("sponsorForm"), wrap = document.getElementById("otherWrap");
    var other = document.getElementById("otherAmt"), err = document.getElementById("otherErr");
    function amount() {
      var v = form.querySelector('input[name="amt"]:checked').value;
      return v === "other" ? Math.round(Number(other.value)) : Number(v);
    }
    function upd() {
      var isOther = form.querySelector('input[name="amt"]:checked').value === "other";
      wrap.hidden = !isOther;
      var amt = amount(), ok = amt >= 1 && amt <= 500;
      var label = ok ? PR.money(amt) : "$…";
      document.getElementById("sumAmt").textContent = label + " " + t("perMonth");
      document.getElementById("confirmBtn").innerHTML = icon("heart", 20) + esc(t("confirmAmt", { amt: label }));
    }
    form.addEventListener("change", function (e) { if (e.target.value === "other") { upd(); other.focus(); } else upd(); });
    other.addEventListener("input", function () { err.textContent = ""; other.removeAttribute("aria-invalid"); upd(); });
    other.addEventListener("blur", function () { var a = amount(); if (!wrap.hidden && !(a >= 1 && a <= 500)) { err.textContent = t("amountError"); other.setAttribute("aria-invalid", "true"); } });
    upd();
    var ts = PR.mountTurnstile(document.getElementById("tsSponsor"), "apadrinhar");
    var sendErr = document.getElementById("sendErr");
    var emailEl = document.getElementById("sponsorEmail"), emailErr = document.getElementById("sponsorEmailErr");
    function emailVal() { return emailEl.value.trim().toLowerCase(); }
    function emailOk() { var v = emailVal(); return !v || (v.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(v)); }
    emailEl.addEventListener("input", function () { emailErr.textContent = ""; emailEl.removeAttribute("aria-invalid"); });
    emailEl.addEventListener("blur", function () { if (!emailOk()) { emailErr.textContent = t("emailError"); emailEl.setAttribute("aria-invalid", "true"); } });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var amt = amount();
      if (!(amt >= 1 && amt <= 500)) { err.textContent = t("amountError"); other.setAttribute("aria-invalid", "true"); other.focus(); return; }
      if (!emailOk()) { emailErr.textContent = t("emailError"); emailEl.setAttribute("aria-invalid", "true"); emailEl.focus(); return; }
      var email = emailVal();
      var a = find(id), btn = document.getElementById("confirmBtn");
      if (btn.disabled) return;
      btn.disabled = true; btn.textContent = t("saving"); sendErr.textContent = "";
      ts.get().then(function (token) {
        if (!token) { var w = new Error(t("tsWait")); w.status = 403; throw w; }
        return PR.createSponsorship({ animalId: id, abrigoId: a.shelter, animalNome: a.form.Name, amount: amt,
          name: document.getElementById("sponsorName").value.trim().slice(0, 40), email: email, lang: PR.getLang() }, token);
      })
        .then(function (r) {
          receiptCache[r.id] = r;
          PR.remember(r);
          if (email) emailNotes[r.id] = { status: r.email, email: email };
          return PR.loadSponsorships().then(function () { location.hash = "#/recibo/" + r.id; });
        })
        .catch(function (e) {
          console.error(e); btn.disabled = false; upd(); ts.reset();
          sendErr.textContent = e.status === 403 || e.status === 429 ? e.message : t("saveError");
        });
    });
  }

  // Receipts come from the database: from the last list read, or asked for one by one.
  var receiptCache = {}, receiptAsked = {}, emailNotes = {};
  function emailNote(rid) {
    var n = emailNotes[rid]; if (!n) return "";
    var key = { enviado: "emailSent", nao_verificado: "emailNotVerified", limite: "emailLimit" }[n.status] || "emailFailed";
    return '<div class="' + (n.status === "enviado" ? "success" : "sim") + '" role="status">' + icon(n.status === "enviado" ? "mail" : "bell", 18) +
      '<span>' + esc(t(key, { email: n.email })) + '</span></div>';
  }
  function pageReceipt(rid) {
    var r = receiptCache[rid] || PR.sponsorships().filter(function (s) { return s.id === rid; })[0];
    if (!r) {
      if (receiptAsked[rid]) return notFound();
      receiptAsked[rid] = true;
      PR.getSponsorship(rid).then(function (x) { if (x) receiptCache[rid] = x; if (location.hash === "#/recibo/" + rid) render(); });
      return '<section class="panel center"><p>' + esc(t("loading")) + '</p></section>';
    }
    var a = find(r.animalId) || { id: r.animalId, shelter: r.abrigoId, form: { Name: r.animalNome } };
    var n = r.animalNome || a.form.Name;
    var d = new Date(r.at).toLocaleDateString(PR.getLang() === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    return '<section class="receipt panel"><span class="ok-ic">' + icon("check", 32) + '</span>' + (find(r.animalId) ? PR.portrait(a, 140) : '') +
      '<h1>' + esc(t("receiptTitle")) + '</h1><p class="lead">' + esc(t("receiptText", { name: n })) + '</p>' +
      '<dl class="facts"><dt>' + esc(t("receiptNo")) + '</dt><dd>' + esc(r.id) + '</dd>' +
      (r.name ? '<dt>' + esc(t("yourName").split(" (")[0]) + '</dt><dd>' + esc(r.name) + '</dd>' : '') +
      '<dt>' + esc(t("amount")) + '</dt><dd>' + PR.money(r.amount) + ' ' + esc(t("perMonth")) + '</dd>' +
      '<dt>' + esc(t("fShelter")) + '</dt><dd>' + esc(shelterName(r.abrigoId || a.shelter)) + '</dd>' +
      '<dt>' + esc(t("date")) + '</dt><dd>' + esc(d) + '</dd></dl>' + emailNote(rid) +
      (r.movedFrom ? '<div class="sim">' + icon("bell", 18) + '<span>' + esc(t("movedNotice", { from: r.movedFrom, to: n })) + '</span></div>' : '') +
      '<h2>' + esc(t("nextTitle")) + '</h2><ul class="money next">' +
        '<li>' + icon("home", 22) + '<span>' + esc(t("next1")) + '</span></li>' +
        '<li>' + icon("bell", 22) + '<span>' + esc(t("next2", { name: n })) + '</span></li>' +
        '<li>' + icon("heart", 22) + '<span>' + esc(t("next3", { name: n })) + '</span></li></ul>' +
      '<div class="sim">' + icon("shield", 18) + '<span>' + esc(t("simNote")) + '</span></div>' +
      '<div class="hero-actions center"><a class="btn btn-primary" href="#/animais">' + esc(t("backList")) + '</a>' +
      '<a class="btn btn-ghost" href="#/meus">' + icon("list", 18) + esc(t("seeMine")) + '</a>' +
      '<a class="btn btn-ghost" href="#/abrigo/' + (r.abrigoId || a.shelter) + '">' + esc(t("seeShelter")) + '</a></div></section>';
  }

  // ---------- My sponsorships: receipts kept in this browser, and the private link sent by email ----------
  function histTable(list) {
    var fmt = function (iso) { return new Date(iso).toLocaleDateString(PR.getLang() === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
    var total = list.reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
    return '<p class="count">' + esc(t("mineHistTotal", { n: list.length, amt: PR.money(total) })) + '</p>' +
      '<div class="panel table-wrap"><table class="table"><thead><tr><th scope="col">' + esc(t("receiptNo")) + '</th><th scope="col">' + esc(t("tableAnimal")) +
      '</th><th scope="col">' + esc(t("fShelter")) + '</th><th scope="col">' + esc(t("amount")) + '</th><th scope="col">' + esc(t("date")) + '</th></tr></thead><tbody>' +
      list.map(function (r) {
        return '<tr><td><a href="#/recibo/' + esc(r.id) + '">' + esc(r.id) + '</a></td><td>' + esc(r.animalNome) +
          (r.movedFrom ? '<br><span class="muted small">' + esc(t("movedFromShort", { from: r.movedFrom })) + '</span>' : '') + '</td>' +
          '<td>' + esc(shelterName(r.abrigoId)) + '</td><td>' + PR.money(r.amount) + ' ' + esc(t("perMonth")) + '</td><td>' + esc(fmt(r.at)) + '</td></tr>';
      }).join("") + '</tbody></table></div>';
  }
  var mineFresh = false;
  function pageMine() {
    var list = PR.mine();
    if (!mineFresh && list.length) {
      // Fresh copy from the database (a pet may have been adopted and the sponsorship moved).
      mineFresh = true;
      PR.getReceipts(list.map(function (r) { return r.id; })).then(function (rows) {
        rows.forEach(function (r) { PR.remember(r); });
        if (location.hash === "#/meus") render();
      }).catch(function (e) { console.error(e); });
    }
    return '<section><div class="page-head"><div><h1>' + esc(t("mineHistTitle")) + '</h1><p class="lead">' + esc(t("mineHistIntro")) + '</p></div></div>' +
      (list.length ? histTable(list) + '<p class="note">' + esc(t("mineHistLocal")) + '</p>' :
        '<div class="empty panel"><p>' + esc(t("mineHistNone")) + '</p><a class="btn btn-cta" href="#/animais">' + esc(t("heroCta")) + '</a></div>') +
      '<div class="sim">' + icon("mail", 18) + '<span>' + esc(t("mineHistOther")) + '</span></div></section>';
  }
  var histCache = {};
  function pageHistory(key) {
    var h = histCache[key];
    if (!h) {
      histCache[key] = { loading: true };
      PR.getHistory(key).then(function (itens) {
        itens.forEach(function (r) { PR.remember(r); });
        histCache[key] = { itens: itens };
      }).catch(function (e) { histCache[key] = { bad: e.status === 400, err: true }; })
        .then(function () { if (location.hash === "#/historico/" + key) render(); });
      return '<section class="panel center"><p>' + esc(t("loading")) + '</p></section>';
    }
    if (h.loading) return '<section class="panel center"><p>' + esc(t("loading")) + '</p></section>';
    var body = h.err ? '<div class="empty panel"><p>' + esc(t(h.bad ? "histBad" : "histError")) + '</p></div>' :
      !h.itens.length ? '<div class="empty panel"><p>' + esc(t("histNone")) + '</p></div>' :
      histTable(h.itens) + '<div class="success" role="status">' + icon("check", 20) + '<span>' + esc(t("histSaved")) + '</span></div>';
    return '<section><div class="page-head"><div><h1>' + esc(t("histTitle")) + '</h1><p class="lead">' + esc(t("histIntro")) + '</p></div></div>' + body +
      '<p class="lead-actions"><a class="btn btn-primary" href="#/animais">' + esc(t("backList")) + '</a>' +
      '<a class="text-link" href="#/meus">' + esc(t("footMine")) + icon("arrow", 16) + '</a></p></section>';
  }

  // ---------- Shelter: add a pet first (numbered groups + live preview), then their list ----------
  var DEFAULT_NEW = { Type: 1, Name: "", Age: 12, Breed1: 307, Breed2: 0, Gender: 1, Color1: 2, Color2: 0, Color3: 0, MaturitySize: 2,
    FurLength: 1, Vaccinated: 2, Dewormed: 2, Sterilized: 2, Health: 1, Quantity: 1, Fee: 0, State: 0, VideoAmt: 0, PhotoAmt: 1, Description: "" };
  var lastAdded = null, lastAdopt = null;
  function hint(id, key) { return key ? '<p class="hint" id="' + id + 'H">' + esc(t(key)) + '</p>' : ''; }
  function sel(id, label, options, value, hk) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '"' + (hk ? ' aria-describedby="' + id + 'H"' : '') + '>' +
      options.map(function (o) {
        return '<option value="' + o[0] + '"' + (String(o[0]) === String(value) ? " selected" : "") + '>' + esc(o[1]) + '</option>';
      }).join("") + '</select>' + hint(id, hk) + '</div>';
  }
  function num(id, label, value, min, max, hk) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input type="number" inputmode="numeric" id="' + id + '" value="' + value +
      '" min="' + min + '" max="' + max + '" step="1"' + (hk ? ' aria-describedby="' + id + 'H"' : '') + '>' + hint(id, hk) + '</div>';
  }
  function subnav(active, shelterId) {
    var mine = DATA.animals.filter(function (a) { return a.shelter === shelterId; }).length;
    function item(key, cls, attrs, label) {
      return '<a class="tab' + (active === key ? " on" : "") + '"' + attrs + (active === key ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }
    return '<nav class="tabs" aria-label="' + esc(t("navShelter")) + '">' +
      item("add", "", ' href="#/abrigo/' + shelterId + '" data-scroll="addSec"', icon("plus", 18) + esc(t("tabAdd"))) +
      item("mine", "", ' href="#/abrigo/' + shelterId + '" data-scroll="mineSec"', icon("list", 18) + esc(t("tabMine", { n: mine }))) +
      item("widget", "", ' href="#/widget"', icon("code", 18) + esc(t("tabWidget"))) + '</nav>';
  }
  function shelterPicker(id, value) {
    return '<div class="field field-inline"><label for="' + id + '">' + icon("home", 18) + esc(t("chooseShelter")) + '</label><select id="' + id + '">' +
      DATA.shelters.map(function (s) { return '<option value="' + s.id + '"' + (s.id === value ? " selected" : "") + '>' + esc(s.name + " · " + s.city) + '</option>'; }).join("") +
      '</select></div>';
  }
  function pageShelter(sid) {
    var shelterId = shelter(sid) ? sid : DATA.shelters[0].id;
    var mine = DATA.animals.filter(function (a) { return a.shelter === shelterId; });
    var ids = mine.map(function (a) { return a.id; });
    var balance = PR.shelterTotals(shelterId).total;
    var saved = PR.sponsorships().filter(function (s) { return s.abrigoId === shelterId; });
    var dateFmt = function (iso) { return new Date(iso).toLocaleDateString(PR.getLang() === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
    var savedRows = saved.map(function (s) {
      return '<tr><td><a href="#/recibo/' + esc(s.id) + '">' + esc(s.id) + '</a></td><td>' + esc(s.animalNome) + (s.movedFrom ? '<br><span class="muted small">' + esc(t("movedFromShort", { from: s.movedFrom })) + '</span>' : '') + '</td><td>' + esc(s.name || t("anonymous")) + '</td>' +
        '<td>' + PR.money(s.amount) + '</td><td>' + esc(dateFmt(s.at)) + '</td></tr>';
    }).join("");
    var savedBody = !PR.sponsorsOk() ? '<p class="muted">' + esc(t("savedError")) + '</p>' : !saved.length ? '<p class="muted">' + esc(t("savedNone")) + '</p>' :
      '<div class="panel table-wrap"><table class="table"><thead><tr><th scope="col">' + esc(t("receiptNo")) + '</th><th scope="col">' + esc(t("tableAnimal")) + '</th><th scope="col">' +
        esc(t("sponsorCol")) + '</th><th scope="col">' + esc(t("amount")) + '</th><th scope="col">' + esc(t("date")) + '</th></tr></thead><tbody>' + savedRows + '</tbody></table></div>';
    var sponsored = mine.filter(function (a) { return PR.sponsorCount(a.id) > 0; }).length;
    var high = mine.filter(function (a) { return PR.level(a.risk) === "high"; }).length;
    var yn = [[1, t("yes")], [2, t("no")], [3, t("notSure")]], d = DEFAULT_NEW;
    var rows = mine.map(function (a) {
      return '<tr><td><a href="#/animal/' + a.id + '"><strong>' + esc(a.form.Name) + '</strong></a><br><span class="muted small">' + esc(subline(a)) + '</span></td>' +
        '<td>' + urgBadge(a.risk) + '<br><span class="muted small">' + PR.pct(a.risk) + '</span></td><td>' + PR.sponsorCount(a.id) + '</td><td>' + a.daysWaiting + '</td>' +
        '<td><button type="button" class="btn btn-ghost btn-sm" data-adopt="' + esc(a.id) + '">' + esc(t("adoptBtn")) + '</button></td></tr>';
    }).join("");
    var okMsg = lastAdded && lastAdded.shelter === shelterId ? '<div class="success" role="status">' + icon("check", 20) + '<span>' + esc(t("addedOk", { name: lastAdded.form.Name })) +
      ' <a href="#/animal/' + lastAdded.id + '">' + esc(t("seeAnimal", { name: lastAdded.form.Name })) + '</a></span></div>' : '';
    return '<section><div class="page-head"><div><h1>' + esc(t("shelterTitle")) + '</h1><p class="lead">' + esc(t("shelterIntro")) + '</p></div>' +
        shelterPicker("shelterPick", shelterId) + '</div>' + subnav("add", shelterId) +
      '<div class="add-layout" id="addSec"><form id="addForm" class="panel" novalidate><h2>' + esc(t("addTitle")) + '</h2>' + okMsg +
        '<fieldset class="fs"><legend><span class="num">1</span>' + esc(t("grp1")) + '</legend><div class="form-grid">' +
          '<div class="field wide"><label for="fName">' + esc(t("name")) + ' <span class="req" aria-hidden="true">*</span></label>' +
            '<input type="text" id="fName" maxlength="30" required aria-required="true" aria-describedby="fNameH fNameErr" autocomplete="off">' +
            hint("fName", "nameHint") + '<p class="err" id="fNameErr" role="alert"></p></div>' +
          sel("fType", t("type"), [[1, t("dog")], [2, t("cat")]], d.Type) +
          sel("fGender", t("fSex"), [[1, t("male")], [2, t("female")], [3, t("mixed")]], d.Gender) +
          num("fAge", t("ageMonths"), d.Age, 0, 240) + num("fQty", t("quantity"), d.Quantity, 1, 20, "qtyHint") +
        '</div></fieldset>' +
        '<fieldset class="fs"><legend><span class="num">2</span>' + esc(t("grp2")) + '</legend><div class="form-grid">' +
          sel("fColor", t("color"), [1, 2, 3, 4, 5, 6, 7].map(function (c) { return [c, PR.colorText(c)]; }), d.Color1) +
          sel("fSize", t("fSize"), [[1, t("small")], [2, t("medium")], [3, t("large")], [4, t("xlarge")]], d.MaturitySize) +
        '</div></fieldset>' +
        '<fieldset class="fs"><legend><span class="num">3</span>' + esc(t("grp3")) + '</legend><div class="form-grid">' +
          sel("fVacc", t("fVacc"), yn, d.Vaccinated) + sel("fDeworm", t("fDeworm"), yn, d.Dewormed) + sel("fSteril", t("fSteril"), yn, d.Sterilized) +
          sel("fHealth", t("fHealth"), [[1, t("healthy")], [2, t("minor")], [3, t("serious")]], d.Health) +
        '</div></fieldset>' +
        '<fieldset class="fs"><legend><span class="num">4</span>' + esc(t("grp4")) + '</legend><div class="form-grid">' +
          num("fPhotos", t("photos"), d.PhotoAmt, 0, 30, "photosHint") + num("fFee", t("fee") + " ($)", d.Fee, 0, 500, "feeHint") +
          '<div class="field wide"><label for="fDesc">' + esc(t("description")) + '</label><textarea id="fDesc" rows="4" maxlength="1000" aria-describedby="fDescH"></textarea>' + hint("fDesc", "descHint") + '</div>' +
        '</div></fieldset>' +
        '<button class="btn btn-cta btn-lg btn-block" type="submit">' + icon("plus", 20) + esc(t("publishBtn")) + '</button>' +
      '</form>' +
      '<aside class="panel preview" aria-live="polite" aria-labelledby="h-prev"><h2 id="h-prev">' + esc(t("previewTitle")) + '</h2><div id="livePrev"></div><div id="liveWhy"></div></aside></div>' +
      '<div id="mineSec" class="mine"><div class="section-head"><div><h2>' + esc(t("mineTitle")) + '</h2><p class="muted small">' + esc(t("mineIntro")) + '</p></div></div>' +
      (lastAdopt && lastAdopt.shelter === shelterId ? '<div class="success" role="status" id="adoptMsg">' + icon("check", 20) + '<span>' + esc(lastAdopt.text) + '</span></div>' : '') +
      '<div class="ts" id="tsShelter" aria-label="' + esc(t("tsLabel")) + '"></div><p class="err" id="adoptErr" role="alert"></p>' +
      '<div class="stats small-stats"><div><b>' + mine.length + '</b><span>' + esc(t("statAnimals")) + '</span></div>' +
        '<div><b>' + high + '</b><span>' + esc(t("statHigh")) + '</span></div>' +
        '<div><b>' + sponsored + '</b><span>' + esc(t("statSponsored")) + '</span></div>' +
        '<div><b>' + PR.money(balance) + '</b><span>' + esc(t("statBalance")) + '</span></div></div>' +
      '<div class="panel table-wrap"><table class="table"><thead><tr><th scope="col">' + esc(t("tableAnimal")) + '</th><th scope="col">' + esc(t("tableRisk")) + '</th><th scope="col">' +
        esc(t("tableSponsors")) + '</th><th scope="col">' + esc(t("tableWaiting")) + '</th><th scope="col">' + esc(t("tableAdopt")) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="section-head" id="savedSec"><div><h2>' + esc(t("savedTitle")) + '</h2><p class="muted small">' + esc(t("savedIntro")) + '</p></div></div>' + savedBody + '</div></section>';
  }
  function readForm() {
    function v(id) { return document.getElementById(id).value; }
    function n(id, lo, hi) { var x = Math.round(Number(v(id))); return isFinite(x) ? Math.min(hi, Math.max(lo, x)) : lo; }
    var type = n("fType", 1, 2);
    return Object.assign({}, DEFAULT_NEW, {
      Type: type, Name: v("fName").trim().slice(0, 30), Age: n("fAge", 0, 240), Breed1: type === 1 ? 307 : 266,
      Gender: n("fGender", 1, 3), Color1: n("fColor", 1, 7), MaturitySize: n("fSize", 1, 4),
      Vaccinated: n("fVacc", 1, 3), Dewormed: n("fDeworm", 1, 3), Sterilized: n("fSteril", 1, 3), Health: n("fHealth", 1, 3),
      Quantity: n("fQty", 1, 20), PhotoAmt: n("fPhotos", 0, 30), Fee: n("fFee", 0, 500), Description: v("fDesc").trim().slice(0, 1000)
    });
  }
  function bindTabs() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-scroll]"), function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var el = document.getElementById(a.dataset.scroll);
        el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      });
    });
  }
  function bindShelter(sid) {
    var shelterId = shelter(sid) ? sid : DATA.shelters[0].id;
    bindTabs();
    document.getElementById("shelterPick").addEventListener("change", function (e) { lastAdded = null; location.hash = "#/abrigo/" + e.target.value; });
    var form = document.getElementById("addForm"), nameEl = document.getElementById("fName"), nameErr = document.getElementById("fNameErr");
    function update() {
      var f = readForm(), preview = { id: "novo", form: Object.assign({}, f, { Name: f.Name || "?" }), look: { earsUp: true }, risk: 0, shelter: shelterId, daysWaiting: 0 };
      var ex = PR.explain(f);
      preview.risk = ex.base;
      document.getElementById("livePrev").innerHTML = '<div class="mini">' + PR.portrait(preview, 88) + '<div><strong>' + esc(f.Name || t("name")) + '</strong>' +
        urgBadge(ex.base) + '<p class="small muted">' + esc(subline(preview)) + '</p></div></div>' + chance(ex.base);
      document.getElementById("liveWhy").innerHTML = '<h3>' + esc(t("previewHelps")) + '</h3>' + helpsList(ex);
    }
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    nameEl.addEventListener("input", function () { nameErr.textContent = ""; nameEl.removeAttribute("aria-invalid"); });
    nameEl.addEventListener("blur", function () { if (!nameEl.value.trim()) { nameErr.textContent = t("nameError"); nameEl.setAttribute("aria-invalid", "true"); } });
    update();
    // Simulated adoption: two clicks, then sponsorships move to the highest-risk pet left at this shelter.
    var tsEl = document.getElementById("tsShelter"), ts = tsEl ? PR.mountTurnstile(tsEl, "adoptar") : null;
    document.getElementById("mineSec").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-adopt]"); if (!btn || btn.disabled) return;
      var id = btn.getAttribute("data-adopt"), a = find(id);
      if (!btn.getAttribute("data-sure")) { btn.setAttribute("data-sure", "1"); btn.textContent = t("adoptConfirm"); return; }
      var next = DATA.animals.filter(function (x) { return x.shelter === a.shelter && x.id !== id; })[0];
      btn.disabled = true; btn.textContent = t("saving");
      document.getElementById("adoptErr").textContent = "";
      (ts ? ts.get() : Promise.resolve("")).then(function (token) {
        if (!token) { var w = new Error(t("tsWait")); w.status = 403; throw w; }
        return PR.adopt({ animalId: id, abrigoId: a.shelter, animalNome: a.form.Name, destinoId: next ? next.id : "", destinoNome: next ? next.form.Name : "" }, token);
      })
        .then(function (r) {
          var text = t("adoptedOk", { name: a.form.Name }) + (r.movidos ? " " + t("movedOk", { n: r.movidos, to: r.destino.nome }) : "");
          lastAdopt = { shelter: a.shelter, text: text };
          return PR.loadSponsorships().then(function () {
            render(); var m = document.getElementById("adoptMsg"); if (m) m.scrollIntoView({ block: "center" });
          });
        })
        .catch(function (err) {
          btn.disabled = false; btn.removeAttribute("data-sure"); btn.textContent = t("adoptBtn"); if (ts) ts.reset();
          document.getElementById("adoptErr").textContent = t("adoptError") + " " + err.message;
        });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = readForm();
      if (!f.Name) { nameErr.textContent = t("nameError"); nameEl.setAttribute("aria-invalid", "true"); nameEl.focus(); return; }
      var added = PR.load("pr_added", []);
      var a = { id: "n" + Date.now().toString(36), shelter: shelterId, daysWaiting: 0, added: true,
        look: { earsUp: Math.random() > 0.5, spots: false }, descEn: f.Description, descPt: f.Description, form: f };
      added.push(a); PR.save("pr_added", added);
      a.risk = PR.risk(f); DATA.animals.push(a); DATA.animals.sort(function (x, y) { return y.risk - x.risk; });
      lastAdded = a;
      render();
      var ok = document.querySelector(".success");
      if (ok) ok.scrollIntoView({ block: "center" });
    });
  }

  // ---------- Widget (part of the shelter area) ----------
  function widgetUrl(s, lang) {
    var u = new URL("widget.html", PR.BASE_URL);
    u.searchParams.set("abrigo", s); u.searchParams.set("lang", lang); u.searchParams.set("n", "3");
    return u.toString();
  }
  function pageWidget() {
    var s = DATA.shelters[0].id, l = PR.getLang();
    return '<section><div class="page-head"><div><h1>' + esc(t("widgetTitle")) + '</h1><p class="lead">' + esc(t("widgetIntro")) + '</p></div></div>' +
      subnav("widget", s).replace(/data-scroll="[^"]*"/g, "") +
      '<div class="two"><div class="panel"><h2>' + esc(t("widgetCode")) + '</h2><p class="muted">' + esc(t("widgetSteps")) + '</p>' +
        '<div class="form-grid">' + sel("wShelter", t("chooseShelter"), DATA.shelters.map(function (x) { return [x.id, x.name + " · " + x.city]; }), s) +
        sel("wLang", t("widgetLang"), [["pt", "Português"], ["en", "English"]], l) + '</div>' +
        '<pre id="wCode"></pre><button class="btn btn-primary" id="wCopy" type="button">' + icon("code", 18) + esc(t("copy")) + '</button></div>' +
      '<div class="panel"><h2>' + esc(t("widgetPreview")) + '</h2><iframe id="wFrame" title="Padrinho Rápido widget" class="wframe"></iframe></div></div></section>';
  }
  function bindWidget() {
    function upd() {
      var url = widgetUrl(document.getElementById("wShelter").value, document.getElementById("wLang").value);
      document.getElementById("wCode").textContent = '<iframe src="' + url + '" width="360" height="560" style="border:0" title="Padrinho Rápido" loading="lazy"></iframe>';
      document.getElementById("wFrame").src = url;
    }
    document.getElementById("wShelter").addEventListener("change", upd);
    document.getElementById("wLang").addEventListener("change", upd);
    document.getElementById("wCopy").addEventListener("click", function (e) {
      var btn = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(document.getElementById("wCode").textContent) : Promise.reject())
        .then(function () { btn.innerHTML = icon("check", 18) + esc(t("copied")); }, function () {});
    });
    upd();
  }

  var ABOUT = {
    pt: [
      ["O problema", "Nos abrigos, uma parte dos animais fica muitos meses à espera de família. Nos dados da PetFinder.my, 28% ficaram mais de 100 dias sem adopção. O dinheiro e a atenção nem sempre chegam primeiro a esses."],
      ["O que o modelo faz", "Um modelo LightGBM treinado com perfis reais da PetFinder.my (Malásia) estima, só com os campos do formulário de publicação, a probabilidade de um animal ficar mais de 100 dias à espera. Na validação, os 20% com mais risco ficaram de facto à espera em 58% dos casos, contra 28% ao acaso."],
      ["O que o modelo não faz", "Não diz quanto vale um animal nem decide quem é adoptado. Serve para ordenar onde a ajuda faz mais falta. É uma estimativa treinada com dados da Malásia: noutros países tem de ser confirmada com dados locais."],
      ["Barato de manter", "O modelo corre no browser de quem visita a página (49 KB). O site é estático e serve-se do plano grátis da Cloudflare. Não há servidor de ML a pagar."],
      ["Os dados deste protótipo", "Os 48 animais e os 5 abrigos são inventados por um script. Nenhum dado da competição é mostrado ou redistribuído. As fotos são ilustrativas: vêm do Unsplash (licença gratuita, também para uso comercial) e os animais fotografados não são estes perfis. Os créditos estão em CREDITOS-FOTOS.md. Os animais que um abrigo junta no painel aparecem com um retrato desenhado."],
      ["Pagamentos", "Todos os apadrinhamentos são simulados: não pedimos cartão e não cobramos nada. Os apadrinhamentos feitos aqui ficam guardados numa base de dados de teste (Cloudflare D1), que alimenta o recibo e o saldo do painel do abrigo."],
      ["Código", "Código aberto sob licença MIT."]
    ],
    en: [
      ["The problem", "At shelters, some animals wait many months for a family. In the PetFinder.my data, 28% waited more than 100 days for adoption. Money and attention do not always reach those first."],
      ["What the model does", "A LightGBM model trained on real PetFinder.my profiles (Malaysia) estimates, from the listing form fields only, the chance that a pet waits more than 100 days. In validation, the 20% with the highest risk really waited in 58% of cases, against 28% at random."],
      ["What the model does not do", "It does not say what a pet is worth and does not decide who gets adopted. It ranks where help is needed most. It is an estimate trained on Malaysian data: other countries need to confirm it with local data."],
      ["Cheap to run", "The model runs in the visitor's browser (49 KB). The site is static and served from Cloudflare's free plan. There is no ML server to pay for."],
      ["Data in this prototype", "The 48 animals and 5 shelters are made up by a script. No competition data is shown or redistributed. The photos are illustrative: they come from Unsplash (free licence, commercial use allowed) and the animals in them are not these profiles. Credits are in CREDITOS-FOTOS.md. Animals a shelter adds in its panel get a drawn portrait."],
      ["Payments", "All sponsorships are simulated: we ask for no card and charge nothing. Sponsorships made here are saved in a test database (Cloudflare D1), which feeds the receipt and the shelter panel balance."],
      ["Code", "Open source under the MIT licence."]
    ]
  };
  function pageAbout() {
    return '<section class="about"><h1>' + esc(t("aboutTitle")) + '</h1>' + ABOUT[PR.getLang()].map(function (p) {
      return '<div class="panel"><h2>' + esc(p[0]) + '</h2><p>' + esc(p[1]) + '</p></div>';
    }).join("") + modelNote() + '<p><a class="btn btn-cta btn-lg" href="#/animais">' + esc(t("heroCta")) + icon("arrow", 20) + '</a></p></section>';
  }
  function notFound() { return '<section class="panel center"><p>' + esc(t("notFound")) + '</p><a class="btn btn-primary" href="#/">Padrinho Rápido</a></section>'; }

  // ---------- Shell ----------
  function chrome(page) {
    document.documentElement.lang = PR.getLang() === "pt" ? "pt" : "en";
    document.getElementById("banner").textContent = t("protoBanner");
    document.getElementById("footer").textContent = t("footer");
    document.getElementById("langBtn").textContent = t("lang");
    document.getElementById("skipLink").textContent = t("skip");
    document.getElementById("navSponsor").textContent = t("navSponsor");
    var fm = document.getElementById("footMine"); if (fm) fm.textContent = t("footMine");
    var active = { animais: "navAnimals", animal: "navAnimals", apadrinhar: "navAnimals", abrigo: "navShelter", widget: "navShelter", sobre: "navAbout" }[page];
    ["navAnimals", "navShelter", "navAbout"].forEach(function (k) {
      var el = document.querySelector('[data-nav="' + k + '"]'); el.textContent = t(k);
      el.classList.toggle("active", k === active);
      if (k === active) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
    var titles = { "": "", animais: t("listTitle"), abrigo: t("shelterTitle"), widget: t("widgetTitle"), sobre: t("aboutTitle"), meus: t("mineHistTitle"), historico: t("histTitle") };
    document.title = (titles[page] ? titles[page] + " · " : "") + "Padrinho Rápido";
  }
  function render() {
    if (DATA) DATA.animals = DATA.animals.filter(function (a) { return !PR.isAdopted(a.id); });
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var page = parts[0], arg = decodeURIComponent(parts[1] || ""), html, bind;
    switch (page) {
      case "": html = pageHome(); break;
      case "animais": html = pageList(); bind = bindList; break;
      case "animal": html = pageAnimal(arg); break;
      case "apadrinhar": html = pageSponsor(arg); bind = function () { if (find(arg)) bindSponsor(arg); }; break;
      case "recibo": html = pageReceipt(arg); break;
      case "abrigo": html = pageShelter(arg); bind = function () { bindShelter(arg); }; break;
      case "widget": html = pageWidget(); bind = bindWidget; break;
      case "sobre": html = pageAbout(); break;
      case "meus": html = pageMine(); break;
      case "historico": html = pageHistory(arg); break;
      default: html = notFound();
    }
    view.innerHTML = html;
    document.body.classList.toggle("has-sticky", page === "animal" && !!view.querySelector(".sticky-cta"));
    chrome(page);
    if (bind) bind();
  }

  document.getElementById("langBtn").addEventListener("click", function () {
    PR.setLang(PR.getLang() === "pt" ? "en" : "pt"); render();
  });
  document.getElementById("skipLink").addEventListener("click", function (e) { e.preventDefault(); view.focus(); });
  var lastPage = null;
  window.addEventListener("hashchange", function () {
    var p = (location.hash || "#/").split("/")[1] || "";
    if (p !== "abrigo") { lastAdded = null; lastAdopt = null; }
    if (p !== "meus") mineFresh = false;
    // Fresh counts and balances from the database before each page.
    PR.loadSponsorships().then(function () {
      render();
      if (p !== lastPage || p === "animal" || p === "apadrinhar") window.scrollTo(0, 0);
      lastPage = p;
    });
  });
  PR.loadModel().then(PR.loadData).then(function (d) { DATA = d; return PR.loadSponsorships(); }).then(function () { render(); }).catch(function (e) {
    view.innerHTML = '<section class="panel"><p>Erro ao carregar os dados / Error loading data.</p></section>';
    console.error(e);
  });
})();
