(function () {
  /* Roster teaser: blurred and locked until a plan is active */
  var teaser = document.getElementById("teaser");
  var list = CREATORS.slice(0, 8);
  var cards = '<div class="grid-cards' + (CCC.hasPlan() ? '' : ' blurred') + '">' + list.map(CCC.creatorCard).join("") + '</div>';
  if (CCC.hasPlan()) {
    teaser.innerHTML = cards + '<div style="text-align:center;margin-top:24px;"><a class="btn btn-primary" href="roster.html">Open the full roster</a></div>';
    document.getElementById("teaserSub").textContent = "Your plan is active. Here is a preview of the roster.";
  } else {
    teaser.innerHTML = cards + CCC.lockBox("Subscribe to unlock the roster", "Get access to 50 vetted regional creators with rate cards, audience data and instant booking.");
  }

  CCC.renderPlans(document.getElementById("plansHome"));

  /* Contact form (demo) */
  var form = document.getElementById("contactForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!CCC.formError(form)) return;
    document.getElementById("contactCard").innerHTML = '<div class="success"><div class="tick">\u2713</div><h3>Message sent</h3><p>Thank you. The CCC team will get back to you within one business day. (Demo: nothing was actually sent.)</p></div>';
  });
})();
