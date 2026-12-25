(function () {
  var host = document.getElementById("profileHost");
  var id = new URLSearchParams(location.search).get("id");
  var c = CREATORS.filter(function (x) { return x.id === id; })[0];

  if (!c) {
    host.innerHTML = '<div class="panel" style="text-align:center;"><h3>Creator not found</h3><p>That profile does not exist.</p><a class="btn btn-primary" href="roster.html">Back to roster</a></div>';
    return;
  }
  if (!CCC.hasPlan()) {
    host.innerHTML = '<div class="breadcrumb"><a href="roster.html">\u2190 Back to roster</a></div><div class="locked-wrap" style="min-height:420px;"><div class="blurred panel"><h1>' + CCC.escape(c.name) + '</h1><p>Profile details, rate card and audience insights are available to subscribers.</p><div class="stat-row"><div class="stat-box"><b>00.0k</b><span>Followers</span></div><div class="stat-box"><b>0.0%</b><span>Engagement</span></div><div class="stat-box"><b>00%</b><span>Local audience</span></div><div class="stat-box"><b>\u20b900,000</b><span>Reel from</span></div></div></div>' +
      CCC.lockBox("Subscribe to view this profile", "Unlock full profiles, rate cards, audience insights and booking with any CCC plan.") + '</div>';
    return;
  }

  var r = c.rates;
  var colors = ["linear-gradient(135deg,#2E3192,#0095DA)", "linear-gradient(135deg,#094D8D,#0095DA)", "linear-gradient(135deg,#ED1C24,#2E3192)"];
  var left = CCC.creditsLeft();

  host.innerHTML =
    '<div class="breadcrumb"><a href="roster.html">\u2190 Back to roster</a></div>' +
    '<div class="profile-layout"><div>' +
    '<div class="profile-head"><div class="avatar" style="background:' + CCC.gradient(c.id) + '">' + CCC.initials(c.name) + '</div>' +
    '<div><h1>' + CCC.escape(c.name) + ' <span class="vetted">\u2713</span></h1><div class="cc-handle" style="font-size:14px;">' + c.handle + ' \u00b7 ' + c.city + ' \u00b7 ' + c.platform + '</div>' +
    '<div class="tags" style="margin-top:8px;"><span class="tag">' + c.niche + '</span><span class="tag tag-light">' + c.language + '</span><span class="tag tag-light">Vetted by CCC</span></div></div></div>' +
    '<div class="stat-row"><div class="stat-box"><b>' + CCC.followers(c.followers) + '</b><span>Followers</span></div><div class="stat-box"><b>' + c.engagement + '%</b><span>Avg engagement</span></div><div class="stat-box"><b>' + c.localShare + '%</b><span>Audience in North Karnataka</span></div><div class="stat-box"><b>' + c.age1824 + '%</b><span>Audience aged 18 to 24</span></div></div>' +
    '<div class="panel"><h3>About</h3><p style="margin:0;color:var(--muted);">' + c.bio + ' Creates in ' + c.language + '.</p></div>' +
    '<div class="panel"><h3>Rate card</h3><table class="rate-table"><tr><td>Instagram Reel</td><td>' + CCC.inr(r.reel) + '</td></tr><tr><td>Story set (3 frames)</td><td>' + CCC.inr(r.story) + '</td></tr><tr><td>Photo post / carousel</td><td>' + CCC.inr(r.post) + '</td></tr><tr><td>YouTube integration</td><td>' + CCC.inr(r.youtube) + '</td></tr></table>' +
    '<p style="font-size:12.5px;color:var(--muted);margin:12px 0 0;">Creators receive these rates in full. Final fee is confirmed by CCC when your booking is accepted.</p></div>' +
    '<div class="panel"><h3>Audience insights</h3>' +
    '<div class="bar"><div class="lbl"><span>Audience in North Karnataka</span><b>' + c.localShare + '%</b></div><div class="track"><div class="fill" style="width:' + c.localShare + '%"></div></div></div>' +
    '<div class="bar"><div class="lbl"><span>Aged 18 to 24</span><b>' + c.age1824 + '%</b></div><div class="track"><div class="fill" style="width:' + c.age1824 + '%"></div></div></div>' +
    '<div class="bar" style="margin-bottom:0;"><div class="lbl"><span>Engagement rate</span><b>' + c.engagement + '%</b></div><div class="track"><div class="fill" style="width:' + Math.min(100, c.engagement * 10) + '%"></div></div></div></div>' +
    '<div class="panel"><h3>Recent work (sample)</h3><div class="work-grid">' + c.work.map(function (w, i) { return '<div class="work" style="background:' + colors[i] + '"><b>' + w.title + '</b><span>' + CCC.followers(w.views) + ' views</span></div>'; }).join("") + '</div></div>' +
    '</div>' +
    '<aside class="book-card"><h3>Book ' + c.name.split(" ")[0] + '</h3>' +
    '<div class="left">' + (left > 0 ? left + ' of ' + CCC.state.plan.total + ' bookings left on your plan' : 'No bookings left on your plan') + '</div>' +
    '<ul><li>Contract issued by CCC</li><li>Payment protection on both sides</li><li>Availability confirmed within 24 hours</li><li>Performance report after delivery</li></ul>' +
    (left > 0 ? '<button class="btn btn-red btn-block" id="bookBtn">Book Now</button>' : '<a class="btn btn-primary btn-block" href="plans.html">Upgrade plan</a>') + '</aside></div>';

  var btn = document.getElementById("bookBtn");
  if (btn) btn.addEventListener("click", function () { openBooking(); });

  function openBooking() {
    var html = '<div id="bkForm"><h3>Book ' + CCC.escape(c.name) + '</h3><p class="sub">Tell us what you need. CCC will confirm availability and the final fee.</p>' +
      '<form id="bk" novalidate><div class="form-grid">' +
      '<div class="field"><label>Deliverable</label><select id="bkDel"><option>Instagram Reel</option><option>Story set (3 frames)</option><option>Photo post / carousel</option><option>YouTube integration</option></select></div>' +
      '<div class="field"><label>Campaign goal</label><select id="bkGoal"><option>Brand awareness</option><option>Store footfall</option><option>Leads and enquiries</option><option>Product launch</option><option>Event promotion</option></select></div>' +
      '<div class="field"><label>Preferred start date</label><input type="date" id="bkDate" required><div class="err"></div></div>' +
      '<div class="field"><label>Budget for creator fee (\u20b9)</label><input type="text" id="bkBudget" placeholder="e.g. ' + r.reel + '" required><div class="err"></div></div>' +
      '<div class="field full"><label>Your brand and what you need</label><textarea id="bkBrief" rows="3" placeholder="Describe your business, audience and the content you want..." required></textarea><div class="err"></div></div>' +
      '<div class="field"><label>Company name</label><input type="text" id="bkCo" required><div class="err"></div></div>' +
      '<div class="field"><label>Email or phone</label><input type="text" id="bkContact" required><div class="err"></div></div>' +
      '</div><div style="margin-top:20px;display:flex;gap:10px;"><button type="button" class="btn btn-outline" id="bkCancel">Cancel</button><button type="submit" class="btn btn-red" style="flex:1;">Send booking request</button></div></form></div>';
    CCC.openModal(html, function (modal, close) {
      modal.querySelector("#bkCancel").addEventListener("click", close);
      modal.querySelector("#bk").addEventListener("submit", function (e) {
        e.preventDefault();
        if (!CCC.formError(modal.querySelector("#bk"))) return;
        var ref = CCC.refId("CCC-BK");
        CCC.addBooking({ ref: ref, creatorId: c.id, creator: c.name, deliverable: modal.querySelector("#bkDel").value, goal: modal.querySelector("#bkGoal").value, company: modal.querySelector("#bkCo").value, date: modal.querySelector("#bkDate").value, at: Date.now() });
        modal.querySelector("#bkForm").innerHTML = '<div class="success"><div class="tick">\u2713</div><h3>Request sent</h3><p>Your booking request for <b>' + CCC.escape(c.name) + '</b> has been sent to CCC. We will confirm availability and the final fee within 24 hours.</p><div class="ref">Reference ' + ref + '</div><p style="font-size:12.5px;">Demo: no request was actually sent.</p><div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap;"><a class="btn btn-primary" href="roster.html">Back to roster</a><a class="btn btn-outline" href="dashboard.html">View my account</a></div></div>';
        var lf = CCC.creditsLeft();
        var lb = document.querySelector(".book-card .left"); if (lb) lb.textContent = lf > 0 ? lf + " of " + CCC.state.plan.total + " bookings left on your plan" : "No bookings left on your plan";
        if (lf === 0) { var b = document.getElementById("bookBtn"); if (b) b.outerHTML = '<a class="btn btn-primary btn-block" href="plans.html">Upgrade plan</a>'; }
        var chip = document.querySelector(".nav-right .chip-ok"); if (chip) chip.textContent = CCC.state.plan.name + " \u00b7 " + lf + " bookings left";
      });
    });
  }
})();
