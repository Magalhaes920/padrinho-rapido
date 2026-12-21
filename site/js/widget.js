// Padrinho Rapido widget: the N pets of one shelter that most need a sponsor. Links open the main site in a new tab.
(function () {
  "use strict";
  var t = PR.t, esc = PR.esc, box = document.getElementById("w");
  var q = new URLSearchParams(location.search);
  var shelterId = q.get("abrigo") || "", n = Math.min(6, Math.max(1, parseInt(q.get("n"), 10) || 3));
  var site = PR.BASE_URL, lang = PR.getLang();
  document.documentElement.lang = lang;
  var TXT = {
    pt: { title: "Precisam de padrinho", sub: "{s}: os que arriscam esperar mais tempo por família.", go: "Apadrinhar", all: "Ver todos e apadrinhar", none: "Abrigo não encontrado.", note: "Protótipo: perfis inventados, fotos ilustrativas, pagamentos simulados." },
    en: { title: "Need a sponsor", sub: "The pets at {s} most likely to wait longest for a family.", go: "Sponsor", all: "See all and sponsor", none: "Shelter not found.", note: "Prototype: made-up profiles, illustrative photos, simulated payments." }
  }[lang];
  PR.loadModel().then(PR.loadData).then(function (d) { return PR.loadSponsorships().then(function () { return d; }); }).then(function (d) {
    var s = d.shelters.filter(function (x) { return x.id === shelterId; })[0] || d.shelters[0];
    if (!s) { box.textContent = TXT.none; return; }
    var list = d.animals.filter(function (a) { return a.shelter === s.id && !a.added && !PR.isAdopted(a.id); }).slice(0, n);
    var lv = { high: t("urgHigh"), mid: t("urgMid"), low: t("urgLow") };
    box.innerHTML = '<div class="head">' + PR.LOGO + '<strong>' + esc(TXT.title) + '</strong></div>' +
      '<p class="sub">' + esc(TXT.sub.replace("{s}", s.name)) + '</p>' +
      list.map(function (a) {
        var l = PR.level(a.risk);
        return '<a class="item" target="_blank" rel="noopener" href="' + site + '?lang=' + lang + '#/apadrinhar/' + a.id + '">' + PR.portrait(a, 72) +
          '<div><b>' + esc(a.form.Name) + '</b><span class="urg urg-' + l + '">' + esc(lv[l]) + '</span><br>' +
          '<span>' + esc(t("waitingCap", { n: a.daysWaiting })) + '</span></div><span class="go">' + esc(TXT.go) + ' →</span></a>';
      }).join("") +
      '<a class="cta" target="_blank" rel="noopener" href="' + site + '?lang=' + lang + '#/animais">' + esc(TXT.all) + '</a>' +
      '<p class="note">' + esc(TXT.note) + '</p>';
  });
})();
