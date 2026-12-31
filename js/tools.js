/* Small tools inside the guides: split calculator, budget, meeting timer, question picker,
   chore balance, checklists and copy buttons. Everything stays in the browser. */
(function () {
  "use strict";
  var root = document.documentElement;
  var article = document.getElementById("main");
  if (!article) return;
  var locale = root.lang || "en";
  var number = new Intl.NumberFormat(locale, { useGrouping: "always", maximumFractionDigits: 0 });

  function all(sel, el) { return Array.prototype.slice.call((el || article).querySelectorAll(sel)); }
  function used(name) {
    // The line about the app comes after the result, not before it.
    all('.tool[data-tool="' + name + '"] .toolCta').forEach(function (c) { c.hidden = false; });
    if (used[name] || !window.posthog || !window.posthog.capture) return;
    used[name] = true;
    window.posthog.capture("guide_tool_used", { tool: name, language: locale });
  }
  function val(input) { return Math.max(0, parseFloat(String(input.value).replace(",", ".")) || 0); }
  function put(tool, name, text) { all('[data-out="' + name + '"]', tool).forEach(function (o) { o.textContent = text; }); }

  var run = {
    split: function (tool) {
      function draw() {
        var a = val(tool.querySelector('[name="a"]')), b = val(tool.querySelector('[name="b"]')), c = val(tool.querySelector('[name="c"]'));
        var share = a + b ? a / (a + b) : 0.5;
        var same = (a + b - c) / 2; // what each keeps when both keep the same
        [["half", c / 2], ["income", c * share], ["same", Math.min(c, Math.max(0, a - same))]].forEach(function (row) {
          put(tool, row[0] + "A", number.format(row[1]));
          put(tool, row[0] + "B", number.format(c - row[1]));
          put(tool, row[0] + "Ka", number.format(a - row[1]));
          put(tool, row[0] + "Kb", number.format(b - (c - row[1])));
        });
        put(tool, "share", Math.round(share * 100) + " / " + (100 - Math.round(share * 100)));
      }
      tool.addEventListener("input", function () { used("split"); draw(); });
      draw();
    },
    budget: function (tool) {
      function draw() {
        var left = val(tool.querySelector('[name="in"]'));
        all("input:not([name=in])", tool).forEach(function (i) { left -= val(i); });
        put(tool, "left", number.format(left));
        put(tool, "week", number.format(left / 4.3));
        tool.classList.toggle("isMinus", left < 0);
      }
      tool.addEventListener("input", function () { used("budget"); draw(); });
      draw();
    },
    questions: function (tool) {
      var pool = all("ol > li").filter(function (li) { return /[?？]/.test(li.textContent) && !tool.contains(li); }).map(function (li) { return li.textContent.trim(); });
      var list = tool.querySelector("ol");
      function draw() {
        var left = pool.slice();
        list.innerHTML = "";
        for (var n = 0; n < 4 && left.length; n++) {
          var li = document.createElement("li");
          li.textContent = left.splice(Math.floor(Math.random() * left.length), 1)[0];
          list.appendChild(li);
        }
      }
      tool.querySelector("button").addEventListener("click", function () { used("questions"); draw(); });
      draw();
    },
    timer: function (tool) {
      // The steps come from the agenda table above the timer.
      var steps = all("table")[0].querySelectorAll("tbody tr");
      steps = Array.prototype.map.call(steps, function (tr) {
        var c = tr.children, m = c[0].textContent.match(/\d+/g) || [0, 5];
        return { s: (m[1] - m[0]) * 60, title: c[1].textContent, ask: c[2].textContent };
      });
      var i = 0, left = steps[0].s, tick = null;
      var start = tool.querySelector("[data-start]"), bar = tool.querySelector(".toolBar i");
      function draw() {
        put(tool, "time", Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2));
        put(tool, "step", steps[i].title);
        put(tool, "ask", steps[i].ask);
        bar.style.width = (100 * (1 - left / steps[i].s)) + "%";
        start.textContent = start.getAttribute(tick ? "data-pause" : "data-start");
      }
      function stop() { clearInterval(tick); tick = null; }
      function next() {
        if (i === steps.length - 1) { stop(); i = 0; left = steps[0].s; draw(); put(tool, "step", tool.getAttribute("data-done")); put(tool, "ask", ""); return; }
        i++; left = steps[i].s; draw();
      }
      start.addEventListener("click", function () {
        used("timer");
        if (tick) { stop(); draw(); return; }
        tick = setInterval(function () { left--; if (left <= 0) next(); else draw(); }, 1000);
        draw();
      });
      tool.querySelector("[data-next]").addEventListener("click", next);
      draw();
    },
    chores: function (tool) {
      var rows = all("li", tool);
      function draw() {
        var me = 0, you = 0;
        rows.forEach(function (li) {
          var m = val(li.querySelector("input"));
          if (li.querySelector("button").getAttribute("aria-pressed") === "true") you += m; else me += m;
        });
        put(tool, "me", number.format(me)); put(tool, "you", number.format(you));
        tool.querySelector(".toolBar i").style.width = (me + you ? (100 * me) / (me + you) : 50) + "%";
      }
      tool.addEventListener("click", function (e) {
        var b = e.target.closest("li button");
        if (!b) return;
        used("chores");
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on));
        b.textContent = tool.getAttribute(on ? "data-you" : "data-me");
        draw();
      });
      tool.addEventListener("input", function () { used("chores"); draw(); });
      draw();
    }
  };
  all(".tool").forEach(function (tool) {
    var f = run[tool.getAttribute("data-tool")];
    if (!f) return;
    tool.hidden = false;
    f(tool);
  });

  // Templates: copy with one tap
  all(".copyBox").forEach(function (box) {
    var button = box.querySelector("button");
    if (!navigator.clipboard) return;
    button.hidden = false;
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(box.querySelector("pre").textContent).then(function () {
        used("copy");
        button.textContent = button.getAttribute("data-done");
        setTimeout(function () { button.textContent = button.getAttribute("data-copy"); }, 2000);
      });
    });
  });

  // Checklists: tick items, remembered on this device
  var KEY = "tandem-checks:" + location.pathname, saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_e) { saved = {}; }
  var boxes = all("ul.checks input");
  function count() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    all(".checkCount").forEach(function (c) { c.textContent = done + " / " + boxes.length; });
  }
  boxes.forEach(function (b, i) {
    b.disabled = false;
    b.checked = !!saved[i];
    b.addEventListener("change", function () {
      used("checklist");
      saved[i] = b.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (_e) { /* not remembered then */ }
      count();
    });
  });
  if (boxes.length) count();

  var print = document.querySelector("[data-print]");
  if (print) print.addEventListener("click", function () { used("print"); window.print(); });
})();
