(function () {
  var $ = function (id) { return document.getElementById(id); };
  var region = "hubballi";
  var busy = false, started = false;

  /* region select */
  $("region").innerHTML = Object.keys(AI_REGIONS).map(function (k) { return '<option value="' + k + '">' + AI_REGIONS[k].name + '</option>'; }).join("");

  function scrollDown() { var s = $("scroll"); s.scrollTop = s.scrollHeight; }

  function welcome() {
    started = false;
    $("chat").innerHTML = '<div class="welcome"><img src="assets/logo-icon.png" alt=""><h2>What are we creating for ' + AI_REGIONS[region].name + '?</h2><p>Pick a region, then ask for content ideas, scripts or a campaign plan. Try one of the suggestions below.</p></div>';
  }

  function renderChips() {
    $("chips").innerHTML = AI_REGIONS[region].prompts.map(function (p) { return '<button class="chip-q" data-id="' + p.id + '">' + p.label + '</button>'; }).join("");
    $("chips").querySelectorAll(".chip-q").forEach(function (b) {
      b.addEventListener("click", function () { send(AI_REGIONS[region].prompts.filter(function (p) { return p.id === b.getAttribute("data-id"); })[0].label); });
    });
  }

  function renderSide() {
    $("history").innerHTML = AI_HISTORY.map(function (h, i) { return '<button class="hist" data-i="' + i + '">' + h.label + '</button>'; }).join("");
    $("history").querySelectorAll(".hist").forEach(function (b) {
      b.addEventListener("click", function () {
        var h = AI_HISTORY[+b.getAttribute("data-i")];
        region = h.region; $("region").value = region; renderChips();
        var pr = AI_REGIONS[region].prompts.filter(function (p) { return p.id === h.prompt; })[0];
        $("chat").innerHTML = ""; started = true;
        addUser(pr.label); addBot(pr.blocks, true);
        document.querySelectorAll(".hist").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on");
      });
    });
    var unlocked = CCC.state.aiUnlocked;
    $("sideFoot").innerHTML = unlocked
      ? '<b>AI Consultant: active</b><p>Unlimited regional ideas and scripts are unlocked.</p><a class="btn btn-outline btn-sm btn-block" href="plans.html">View plans</a>'
      : '<b>Free plan</b><p>1 free chat. Subscribe for unlimited regional ideas and scripts.</p><button class="btn btn-red btn-sm btn-block" id="upgrade">Unlock full access</button>';
    var up = $("upgrade"); if (up) up.addEventListener("click", function () { openPaywall(null); });
    renderPaywallBar();
  }

  function renderPaywallBar() {
    var s = CCC.state;
    $("paywallBar").innerHTML = (!s.aiUnlocked && s.aiFreeUsed)
      ? '<div class="paywall"><span><b>You have used your free chat.</b> Subscribe to keep going.</span><button class="btn btn-red btn-sm" id="pwBtn">Unlock full access</button></div>' : "";
    var b = $("pwBtn"); if (b) b.addEventListener("click", function () { openPaywall(null); });
  }

  function addUser(text) {
    var d = document.createElement("div"); d.className = "msg user";
    d.innerHTML = '<div class="bubble-user">' + CCC.escape(text) + '</div>';
    $("chat").appendChild(d); scrollDown();
  }

  function addBot(blocks, instant, done) {
    var d = document.createElement("div"); d.className = "msg";
    d.innerHTML = '<div class="ai-avatar"><img src="assets/logo-icon.png" alt=""></div><div class="bot"></div>';
    $("chat").appendChild(d);
    var bot = d.querySelector(".bot");
    if (instant) { bot.innerHTML = blocks.join(""); scrollDown(); if (done) done(); return; }
    bot.innerHTML = '<div class="typing"><i></i><i></i><i></i></div>';
    scrollDown();
    setTimeout(function () {
      bot.innerHTML = ""; var i = 0;
      (function next() {
        if (i >= blocks.length) { if (done) done(); return; }
        var w = document.createElement("div"); w.className = "block"; w.innerHTML = blocks[i++]; bot.appendChild(w); scrollDown();
        setTimeout(next, 520);
      })();
    }, 1000);
  }

  function answerFor(text) {
    var r = AI_REGIONS[region], t = text.toLowerCase();
    var exact = null;
    Object.keys(AI_REGIONS).forEach(function (k) { AI_REGIONS[k].prompts.forEach(function (p) { if (p.label === text) exact = p; }); });
    if (exact) return exact.blocks;
    if (t.indexOf("script") >= 0) return AI_GENERIC.script(r.name, text);
    if (t.indexOf("festival") >= 0 || t.indexOf("diwali") >= 0 || t.indexOf("calendar") >= 0) return AI_GENERIC.festival(r.name);
    return AI_GENERIC.general(r.name, r.trends, text.length < 80 ? text : "");
  }

  function send(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    var s = CCC.state;
    if (!s.aiUnlocked && s.aiFreeUsed) { openPaywall(text); return; }
    busy = true; started = true;
    if ($("chat").querySelector(".welcome")) $("chat").innerHTML = "";
    document.querySelectorAll(".hist").forEach(function (x) { x.classList.remove("on"); });
    addUser(text);
    $("input").value = ""; autosize(); $("send").disabled = true;
    addBot(answerFor(text), false, function () {
      busy = false;
      if (!CCC.state.aiUnlocked) { CCC.state.aiFreeUsed = true; CCC.save(); renderPaywallBar(); }
    });
  }

  function openPaywall(pending) {
    CCC.openModal(
      '<h3>Unlock the AI Marketing Consultant</h3><p class="sub">You have used your free chat. Subscribe to keep getting region-specific ideas and scripts.</p>' +
      '<div class="panel" style="margin-bottom:16px;"><div class="plan-price"><span class="amt">\u20b91,499</span><span class="per">per month (demo price)</span></div>' +
      '<ul class="plan-list" style="margin:12px 0 0;"><li>Unlimited chats across all regions</li><li>Content ideas based on current regional trends</li><li>Ready-to-shoot scripts tailored to your business</li><li>Scripts and briefs for creators you book</li></ul></div>' +
      '<button class="btn btn-red btn-block" id="pwSub">Subscribe (demo)</button>' +
      '<p style="text-align:center;font-size:13px;color:var(--muted);margin:12px 0 0;">Or get it included with a roster plan: <a href="plans.html">view plans</a></p>',
      function (modal, close) {
        modal.querySelector("#pwSub").addEventListener("click", function () {
          CCC.state.aiUnlocked = true; CCC.save(); close(); CCC.toast("AI Consultant unlocked (demo)");
          renderSide();
          if (pending) setTimeout(function () { send(pending); }, 400);
        });
      });
  }

  function autosize() { var t = $("input"); t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 140) + "px"; }

  $("input").addEventListener("input", function () { autosize(); $("send").disabled = !this.value.trim(); });
  $("input").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(this.value); } });
  $("send").addEventListener("click", function () { send($("input").value); });
  function newChat() { if (busy) return; welcome(); document.querySelectorAll(".hist").forEach(function (x) { x.classList.remove("on"); }); $("input").value = ""; $("send").disabled = true; }
  $("newChat").addEventListener("click", newChat); $("newChatTop").addEventListener("click", newChat);

  $("region").addEventListener("change", function () {
    region = this.value; renderChips();
    if (!started) welcome();
    else { var n = document.createElement("div"); n.style.cssText = "text-align:center;font-size:12.5px;color:#5E656D;margin:0 0 22px;"; n.textContent = "Region switched to " + AI_REGIONS[region].name; $("chat").appendChild(n); scrollDown(); }
  });

  welcome(); renderChips(); renderSide();
})();
