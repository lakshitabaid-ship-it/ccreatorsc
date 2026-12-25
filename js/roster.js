(function () {
  var host = document.getElementById("rosterHost");

  if (!CCC.hasPlan()) {
    host.innerHTML = '<div class="locked-wrap"><div class="blurred">' +
      '<div class="filters"><input type="text" placeholder="Search by name, niche or city"><select><option>Niche</option></select><select><option>City</option></select><select><option>Language</option></select></div>' +
      '<div class="grid-cards">' + CREATORS.slice(0, 12).map(CCC.creatorCard).join("") + '</div></div>' +
      CCC.lockBox("The roster is locked", "Choose a plan to unlock all 50 creator profiles, rate cards and booking. Your plan activates instantly in this demo.") + '</div>';
    return;
  }

  var left = CCC.creditsLeft(), p = CCC.state.plan;
  var banner = '<div class="credit-banner"><div><b>' + p.name + ' plan active.</b> You have <b>' + left + ' of ' + p.total + '</b> creator bookings left.</div><a class="btn btn-outline btn-sm" href="dashboard.html">View my account</a></div>';

  function uniq(key) { return Array.from(new Set(CREATORS.map(function (c) { return c[key]; }))).sort(); }
  function opts(label, arr) { return '<option value="">' + label + '</option>' + arr.map(function (v) { return '<option>' + v + '</option>'; }).join(""); }
  var languages = Array.from(new Set(CREATORS.map(function (c) { return c.language; }))).sort();

  host.innerHTML = banner +
    '<div class="filters"><input type="text" id="q" placeholder="Search by name, handle, niche or city">' +
    '<select id="fNiche">' + opts("All niches", uniq("niche")) + '</select>' +
    '<select id="fCity">' + opts("All cities", uniq("city")) + '</select>' +
    '<select id="fLang">' + opts("All languages", languages) + '</select>' +
    '<select id="fPlat">' + opts("All platforms", uniq("platform")) + '</select>' +
    '<select id="fTier"><option value="">Any size</option><option value="nano">Nano (under 10k)</option><option value="micro">Micro (10k to 50k)</option><option value="mid">Mid (50k to 200k)</option><option value="macro">Macro (200k+)</option></select>' +
    '<select id="fSort"><option value="f">Most followers</option><option value="e">Highest engagement</option><option value="pa">Rate: low to high</option><option value="pd">Rate: high to low</option></select>' +
    '<button class="reset" id="reset">Reset</button></div>' +
    '<div class="results-row"><span id="count"></span></div>' +
    '<div class="grid-cards" id="grid"></div>' +
    '<div style="text-align:center;margin-top:26px;"><button class="btn btn-outline hidden" id="more">Show more creators</button></div>';

  var shown = 18;
  var $ = function (id) { return document.getElementById(id); };

  function filtered() {
    var q = $("q").value.trim().toLowerCase();
    var n = $("fNiche").value, c = $("fCity").value, l = $("fLang").value, pl = $("fPlat").value, t = $("fTier").value, s = $("fSort").value;
    var list = CREATORS.filter(function (x) {
      if (q && (x.name + " " + x.handle + " " + x.niche + " " + x.city).toLowerCase().indexOf(q) < 0) return false;
      if (n && x.niche !== n) return false; if (c && x.city !== c) return false;
      if (l && x.language !== l) return false; if (pl && x.platform !== pl) return false;
      if (t && CCC.tier(x.followers) !== t) return false; return true;
    });
    list.sort(function (a, b) {
      if (s === "f") return b.followers - a.followers; if (s === "e") return b.engagement - a.engagement;
      if (s === "pa") return a.rates.reel - b.rates.reel; return b.rates.reel - a.rates.reel;
    });
    return list;
  }

  function render() {
    var list = filtered();
    $("count").textContent = "Showing " + Math.min(shown, list.length) + " of " + list.length + " creators";
    $("grid").innerHTML = list.length ? list.slice(0, shown).map(CCC.creatorCard).join("") : '<div class="empty-note">No creators match those filters. Try widening your search.</div>';
    $("more").classList.toggle("hidden", list.length <= shown);
  }

  ["q", "fNiche", "fCity", "fLang", "fPlat", "fTier", "fSort"].forEach(function (id) {
    $(id).addEventListener(id === "q" ? "input" : "change", function () { shown = 18; render(); });
  });
  $("reset").addEventListener("click", function () {
    ["q", "fNiche", "fCity", "fLang", "fPlat", "fTier"].forEach(function (id) { $(id).value = ""; });
    $("fSort").value = "f"; shown = 18; render();
  });
  $("more").addEventListener("click", function () { shown += 18; render(); });
  render();
})();
