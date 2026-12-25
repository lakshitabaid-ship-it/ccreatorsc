(function () {
  var host = document.getElementById("dashHost"), s = CCC.state, p = s.plan;
  function date(ts) { return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }

  var planCard;
  if (p) {
    var pct = Math.round((p.used / p.total) * 100);
    planCard = '<div class="panel"><h3>Your plan</h3><div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;"><b style="font-family:Poppins,sans-serif;font-size:22px;color:var(--indigo);">' + p.name + ' plan</b><span class="status-pill" style="background:var(--green-tint);color:var(--green);">Active</span></div>' +
      '<p style="color:var(--muted);margin:6px 0 0;font-size:14px;">Book ' + p.total + ' creators \u00b7 ' + CCC.inr(p.price) + ' for 12 months \u00b7 Activated ' + date(p.at) + '</p>' +
      '<div class="progress"><div style="width:' + pct + '%"></div></div><div style="font-size:13.5px;color:var(--muted);">' + p.used + ' of ' + p.total + ' bookings used \u00b7 <b style="color:var(--green);">' + CCC.creditsLeft() + ' left</b></div>' +
      '<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;"><a class="btn btn-primary btn-sm" href="roster.html">Browse roster</a><a class="btn btn-outline btn-sm" href="plans.html">Change plan</a></div></div>';
  } else {
    planCard = '<div class="panel"><h3>Your plan</h3><p class="empty-note" style="padding:0 0 14px;">No active plan. Subscribe to unlock the creator roster and start booking.</p><a class="btn btn-red btn-sm" href="plans.html">View plans</a></div>';
  }

  var aiCard = '<div class="panel"><h3>AI Marketing Consultant</h3>' +
    (s.aiUnlocked ? '<p style="margin:0 0 14px;color:var(--muted);font-size:14px;">Full access is active. Ask for ideas and scripts for any region.</p>' : '<p style="margin:0 0 14px;color:var(--muted);font-size:14px;">You are on the free plan with 1 free chat.</p>') +
    '<a class="btn btn-outline btn-sm" href="ai-consultant.html">Open the consultant</a></div>';

  var bookings = '<div class="panel"><h3>Creator bookings</h3>' + (s.bookings.length ? s.bookings.map(function (b) {
    return '<div class="list-item"><div><b>' + CCC.escape(b.creator) + '</b><small>' + CCC.escape(b.deliverable) + ' \u00b7 ' + CCC.escape(b.goal) + ' \u00b7 ' + b.ref + '</small></div><div style="text-align:right;"><span class="status-pill">Request sent</span><small>' + date(b.at) + '</small></div></div>';
  }).join("") : '<div class="empty-note">No bookings yet. Open a creator profile and click Book Now.</div>') + '</div>';

  var camps = '<div class="panel"><h3>Campaign management requests</h3>' + (s.campaigns.length ? s.campaigns.map(function (c) {
    return '<div class="list-item"><div><b>' + CCC.escape(c.business) + '</b><small>' + CCC.escape(c.mode) + ' \u00b7 ' + CCC.escape(c.goal) + ' \u00b7 ' + c.ref + '</small></div><div style="text-align:right;"><span class="status-pill">Brief received</span><small>' + date(c.at) + '</small></div></div>';
  }).join("") : '<div class="empty-note">No campaign briefs yet. <a href="campaign-management.html#brief">Submit a brief</a>.</div>') + '</div>';

  host.innerHTML = '<div class="dash-grid">' + planCard + aiCard + '</div><div class="dash-grid">' + bookings + camps + '</div>' +
    '<div style="text-align:center;margin-top:10px;"><button class="btn btn-outline btn-sm" id="resetBtn">Reset demo data</button></div>';
  document.getElementById("resetBtn").addEventListener("click", function () { CCC.reset(); CCC.toast("Demo reset"); setTimeout(function () { location.reload(); }, 600); });
})();
