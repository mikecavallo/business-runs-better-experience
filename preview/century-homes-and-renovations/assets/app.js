(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- hero: fill in the blank ---------- */
  var stage = document.getElementById("stage");
  var blankWord = document.getElementById("blankWord");
  var heroH = document.querySelector("h1.fill");
  var progress = document.getElementById("progress");
  var heroDone = document.getElementById("heroDone");
  var faultButtons = Array.prototype.slice.call(document.querySelectorAll(".fault"));

  var PHRASE = {
    door: "door that hits the vanity",
    floor: "floor the robot trips on",
    outlet: "outlet you need but can\u2019t find"
  };
  var LABEL_SHOW = "Show me", LABEL_FIX = "Fix it", LABEL_DONE = "Fixed";
  var state = { door: "idle", floor: "idle", outlet: "idle" };

  function setLabel(btn, text) {
    var i = btn.querySelector(".fl i");
    if (i) i.textContent = text;
  }
  function fixedCount() {
    return Object.keys(state).filter(function (k) { return state[k] === "fixed"; }).length;
  }
  function updateBlank() {
    var trying = Object.keys(state).filter(function (k) { return state[k] === "trying"; })[0];
    if (trying) {
      blankWord.textContent = PHRASE[trying];
    } else {
      blankWord.innerHTML = "&#8203;";
    }
  }
  function updateProgress() {
    var n = fixedCount();
    if (progress) progress.textContent = n + " of 3 fixed";
    if (n === 3) {
      heroH.classList.add("resolved");
      var stop = document.getElementById("stop");
      if (stop) stop.hidden = false;
      if (heroDone) heroDone.hidden = false;
    }
  }

  function tryFault(f) {
    // revert any other fault currently "trying" (not fixed)
    Object.keys(state).forEach(function (k) {
      if (k !== f && state[k] === "trying") {
        state[k] = "idle";
        var b = document.getElementById("f-" + k);
        b.setAttribute("data-state", "idle");
        setLabel(b, LABEL_SHOW);
      }
      stage.classList.remove("try-" + k);
    });
    state[f] = "trying";
    var btn = document.getElementById("f-" + f);
    btn.setAttribute("data-state", "trying");
    setLabel(btn, LABEL_FIX);
    stage.classList.add("try-" + f);
    updateBlank();
  }

  function fixFault(f) {
    state[f] = "fixed";
    var btn = document.getElementById("f-" + f);
    btn.setAttribute("data-state", "fixed");
    setLabel(btn, LABEL_DONE);
    btn.setAttribute("aria-disabled", "true");
    stage.classList.remove("try-" + f);
    stage.classList.add("fix-" + f);
    updateBlank();
    updateProgress();
  }

  faultButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-fault");
      if (state[f] === "idle") tryFault(f);
      else if (state[f] === "trying") fixFault(f);
      // fixed: no-op
    });
  });
  updateBlank();

  /* ---------- trades reveal ---------- */
  var trades = document.querySelectorAll(".steps-trades li");
  if ("IntersectionObserver" in window && trades.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var li = en.target;
          var idx = Array.prototype.indexOf.call(trades, li);
          setTimeout(function () { li.classList.add("in"); }, (idx % 3) * 90);
          io.unobserve(li);
        }
      });
    }, { threshold: 0.2 });
    trades.forEach(function (li) { io.observe(li); });
  } else {
    trades.forEach(function (li) { li.classList.add("in"); });
  }

  /* ---------- gallery lightbox ---------- */
  var CAPS = [
    "Kitchen remodel \u2014 dark cabinets, granite counters and stainless appliances",
    "Bathroom remodel \u2014 granite-top vanity, wainscot and plantation shutters",
    "White kitchen remodel with red pendant lights",
    "Walk-in shower lined with white subway tile",
    "Finished basement with custom built-ins and a wall-mounted TV",
    "Kitchen with a granite peninsula and beadboard",
    "Tiled shower remodel with a glass enclosure",
    "Bathroom with double sconces, wainscot and a granite vanity",
    "Open kitchen remodel with a breakfast peninsula",
    "Tile shower detail with a mosaic accent band"
  ];
  var gBtns = Array.prototype.slice.call(document.querySelectorAll(".gallery button"));
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var cur = 0, lastFocus = null;

  function showLb(i) {
    cur = (i + gBtns.length) % gBtns.length;
    var srcImg = gBtns[cur].querySelector("img");
    lbImg.src = srcImg.src;
    lbImg.alt = srcImg.alt;
    lbCap.textContent = CAPS[cur] || "";
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    showLb(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.getElementById("lbClose").focus();
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  gBtns.forEach(function (b, i) { b.addEventListener("click", function () { openLb(i); }); });
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { showLb(cur - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { showLb(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") showLb(cur - 1);
    else if (e.key === "ArrowRight") showLb(cur + 1);
  });
  // swipe
  var tx = 0;
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) showLb(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });

  /* ---------- preview form ---------- */
  var form = document.getElementById("quoteForm");
  var msg = document.getElementById("formMsg");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      if (!name || !email) {
        msg.className = "form-msg";
        msg.textContent = "Please add your name and email so we could reply.";
        return;
      }
      msg.className = "form-msg ok";
      msg.textContent = "Thanks, " + name + " \u2014 this is a preview, so nothing was sent. On the real site this would reach Century Homes.";
      form.reset();
    });
  }
})();
