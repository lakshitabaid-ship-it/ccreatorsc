(function () {
  var form = document.getElementById("briefForm");
  document.querySelectorAll("[data-pkg]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById("bp").value = b.getAttribute("data-pkg");
      document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!CCC.formError(form)) return;
    var mode = form.querySelector("input[name=mode]:checked").value;
    var ref = CCC.refId("CCC-CM");
    CCC.addCampaign({ ref: ref, mode: mode, business: document.getElementById("bn").value, city: document.getElementById("bc").value, goal: document.getElementById("bg").value, pkg: document.getElementById("bp").value, at: Date.now() });
    document.getElementById("briefCard").innerHTML = '<div class="success"><div class="tick">\u2713</div><h3>Brief received</h3><p>Thank you, <b>' + CCC.escape(document.getElementById("bn").value) + '</b>. A CCC marketer will review your ' + (mode === "With creators" ? "campaign-with-creators" : "management-only") + ' brief and contact you within one business day to schedule a discovery call.</p><div class="ref">Reference ' + ref + '</div><p style="font-size:12.5px;">Demo: nothing was actually sent.</p><div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap;"><a class="btn btn-primary" href="dashboard.html">View in my account</a><a class="btn btn-outline" href="ai-consultant.html">Try the AI consultant</a></div></div>';
    document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
  });
})();
