/* CCC demo site: shared state, layout and helpers.
   State lives in the browser (localStorage) so the demo "remembers" your plan and bookings. */
(function () {
  var KEY = "ccc_demo_state_v1";
  var DEFAULTS = { plan: null, bookings: [], campaigns: [], aiUnlocked: false, aiFreeUsed: false };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? Object.assign({}, DEFAULTS, JSON.parse(raw)) : Object.assign({}, DEFAULTS);
    } catch (e) { return Object.assign({}, DEFAULTS); }
  }

  var PALETTE = [["#2E3192", "#0095DA"], ["#094D8D", "#0095DA"], ["#ED1C24", "#2E3192"], ["#0095DA", "#2E3192"], ["#2E3192", "#094D8D"]];

  var CCC = window.CCC = {
    state: load(),
    save: function () { try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) {} },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} this.state = Object.assign({}, DEFAULTS); },
    hasPlan: function () { return !!this.state.plan; },
    creditsLeft: function () { var p = this.state.plan; return p ? Math.max(0, p.total - p.used) : 0; },
    activatePlan: function (id) {
      var p = PLANS.filter(function (x) { return x.id === id; })[0];
      this.state.plan = { id: p.id, name: p.name, total: p.count, used: 0, price: p.price, aiDays: p.aiDays, at: Date.now() };
      this.state.aiUnlocked = true;
      this.save();
    },
    addBooking: function (b) { this.state.bookings.unshift(b); if (this.state.plan) this.state.plan.used += 1; this.save(); },
    addCampaign: function (c) { this.state.campaigns.unshift(c); this.save(); },

   inr: function (n) { return "₹" + String(Number(n)); },
perBooking: function (price, count) {
  var value = Number(price) / Number(count);
  return "₹" + (Number.isInteger(value) ? String(value) : value.toFixed(2));
},
    followers: function (n) { return n >= 100000 ? (n / 100000).toFixed(1) + "L" : n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n); },
    initials: function (name) { return name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase(); },
    gradient: function (id) {
      var h = 0; for (var i = 0; i < id.length; i++) h += id.charCodeAt(i);
      var p = PALETTE[h % PALETTE.length]; return "linear-gradient(135deg," + p[0] + "," + p[1] + ")";
    },
    refId: function (prefix) { return prefix + "-" + Math.floor(1000 + Math.random() * 9000); },
    tier: function (n) { return n < 10000 ? "nano" : n < 50000 ? "micro" : n < 200000 ? "mid" : "macro"; },
    escape: function (s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; },

    toast: function (msg) {
      var t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(function () { t.classList.add("show"); }, 10);
      setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2600);
    },

    creatorCard: function (c) {
      return '<a class="creator-card" href="creator.html?id=' + c.id + '">' +
        '<div class="cc-top"><div class="avatar" style="background:' + CCC.gradient(c.id) + '">' + CCC.initials(c.name) + '</div>' +
        '<div class="cc-id"><div class="cc-name">' + CCC.escape(c.name) + ' <span class="vetted" title="Vetted by CCC">\u2713</span></div>' +
        '<div class="cc-handle">' + c.handle + '</div><div class="cc-meta">' + c.city + ' \u00b7 ' + c.platform + '</div></div></div>' +
        '<div class="tags"><span class="tag">' + c.niche + '</span><span class="tag tag-light">' + c.language + '</span></div>' +
        '<p class="cc-bio">' + c.bio + '</p>' +
        '<div class="cc-stats"><div><b>' + CCC.followers(c.followers) + '</b><span>Followers</span></div>' +
        '<div><b>' + c.engagement + '%</b><span>Engagement</span></div>' +
        '<div><b>' + CCC.inr(c.rates.reel) + '</b><span>Reel from</span></div></div>' +
        '<span class="cc-link">View profile</span></a>';
    },

    renderPlans: function (el) {
      var cur = this.state.plan;
      el.innerHTML = PLANS.map(function (p) {
        var isCur = cur && cur.id === p.id;
        return '<div class="plan' + (p.badge === "Most popular" ? " plan-featured" : "") + '">' +
          (p.badge ? '<div class="plan-badge">' + p.badge + '</div>' : '') +
          '<h3>Book ' + p.count + ' creators</h3><div class="plan-name">' + p.name + ' plan</div>' +
          '<div class="plan-price"><span class="amt">' + CCC.inr(p.price) + '</span><span class="per">for 12 months</span></div>' +
          '<div class="plan-unit">' +CCC.perBooking(p.price, p.count) + ' per booking</div>' +
          '<p class="plan-tag">' + p.tagline + '</p>' +
          '<ul class="plan-list">' + p.benefits.map(function (b) { return "<li>" + b + "</li>"; }).join("") + '</ul>' +
          '<button class="btn ' + (isCur ? "btn-outline" : "btn-red") + ' btn-block" data-plan="' + p.id + '"' + (isCur ? " disabled" : "") + '>' +
          (isCur ? "Current plan" : "Subscribe Now") + '</button></div>';
      }).join("");
      el.querySelectorAll("[data-plan]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-plan");
          btn.textContent = "Activating plan..."; btn.disabled = true;
          setTimeout(function () {
            CCC.activatePlan(id);
            CCC.toast("Plan activated (demo). Roster unlocked.");
            setTimeout(function () { location.href = "roster.html"; }, 700);
          }, 900);
        });
      });
    },

    lockBox: function (title, text) {
      return '<div class="lock-overlay"><div class="lock-box"><div class="lock-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>' +
        '<h3>' + title + '</h3><p>' + text + '</p><div class="lock-actions"><a class="btn btn-red" href="plans.html">View plans and unlock</a></div></div></div>';
    },

    formError: function (form) {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var field = el.closest(".field"); var err = field && field.querySelector(".err");
        var bad = !String(el.value || "").trim();
        if (err) err.textContent = bad ? "This field is required" : "";
        if (bad) ok = false;
      });
      return ok;
    },

    openModal: function (html, onMount) {
      var ov = document.createElement("div"); ov.className = "modal-overlay";
      ov.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><button class="modal-x" aria-label="Close">\u00d7</button>' + html + '</div>';
      document.body.appendChild(ov); document.body.classList.add("no-scroll");
      function close() { ov.remove(); document.body.classList.remove("no-scroll"); }
      ov.querySelector(".modal-x").addEventListener("click", close);
      ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
      if (onMount) onMount(ov.querySelector(".modal"), close);
      return close;
    }
  };

  /* ---------- Layout ---------- */
  var page = document.body.getAttribute("data-page") || "";
  function link(href, label, key) { return '<a href="' + href + '"' + (page === key ? ' class="active"' : "") + ">" + label + "</a>"; }

  var headerEl = document.getElementById("site-header");
  if (headerEl) {
    var p = CCC.state.plan;
    var status = p
      ? '<a class="chip chip-ok" href="dashboard.html">' + p.name + ' \u00b7 ' + CCC.creditsLeft() + ' bookings left</a>'
      : '<a class="chip chip-lock" href="plans.html">\ud83d\udd12 Roster locked</a>';
    headerEl.className = "site-header";
    headerEl.innerHTML =
      '<div class="container nav">' +
      '<a class="brand" href="index.html"><img src="assets/logo-icon.png" alt="CCC logo"><span class="brand-text"><b>CCC</b><small>Content Creators\u2019 Community</small></span></a>' +
      '<nav id="mainnav">' +
      link("roster.html", "Roster", "roster") +
      link("plans.html", "Plans", "plans") +
      link("campaign-management.html", "Campaign Management", "campaign") +
      link("ai-consultant.html", "AI Consultant", "ai") +
      link("index.html#how", "How it works", "how") +
      link("dashboard.html", "Account", "dashboard") +
      '<div class="nav-mobile-status">' + status + '</div></nav>' +
      '<div class="nav-right">' + status + (p ? "" : '<a class="btn btn-red btn-sm" href="plans.html">Get access</a>') + '</div>' +
      '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '</div>';
    document.getElementById("menuBtn").addEventListener("click", function () {
      var nav = document.getElementById("mainnav");
      var open = nav.classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.className = "site-footer";
    footerEl.innerHTML =
      '<div class="container footer-grid">' +
      '<div><img class="footer-logo" src="assets/logo.png" alt="Content Creators\u2019 Community"><p>Regional brands and regional creators, connected through one trusted platform. Starting in North Karnataka.</p></div>' +
      '<div><h5>Explore</h5><a href="roster.html">Creator Roster</a><a href="plans.html">Plans</a><a href="index.html#how">How it works</a><a href="dashboard.html">My Account</a></div>' +
      '<div><h5>Services</h5><a href="campaign-management.html">Campaign Management</a><a href="ai-consultant.html">AI Marketing Consultant</a><a href="plans.html">Roster Subscription</a></div>' +
      '<div><h5>Contact</h5><a href="index.html#contact">Talk to the CCC team</a><a href="index.html#faq">FAQs</a><a href="#" id="resetDemo">Reset demo</a></div>' +
      '</div><div class="container footer-bottom">Demo website. No payments, bookings or requests are actually processed. All creator profiles and prices are sample data.</div>';
    var r = document.getElementById("resetDemo");
    if (r) r.addEventListener("click", function (e) {
      e.preventDefault(); CCC.reset(); CCC.toast("Demo reset"); setTimeout(function () { location.href = "index.html"; }, 600);
    });
  }
})();
