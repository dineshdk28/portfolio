/* Portfolio interactions: menu, scroll-spy, reveal effects, typing, skill counters */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("nav_toggle");
  var menu = document.getElementById("nav_menu");
  function setMenu(open) {
    menu.classList.toggle("show", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("i").className = open ? "bx bx-x" : "bx bx-menu-alt-right";
  }
  toggle.addEventListener("click", function () {
    setMenu(!menu.classList.contains("show"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  /* ---------- Header shadow, progress bar, back-to-top ---------- */
  var header = document.getElementById("header");
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("to_top");
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 10);
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Active link (scroll-spy) ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav_link"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }
  setActive("home");

  /* ---------- Reveal on scroll ---------- */
  // Stagger items that sit side by side in a grid
  document.querySelectorAll(".skills_grid .skill").forEach(function (el, i) {
    el.style.setProperty("--d", (i % 2) * 120);
  });
  document.querySelectorAll(".tl_item").forEach(function (el, i) {
    el.style.setProperty("--d", 0);
  });

  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduceMotion) { el.textContent = target + "%"; return; }
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + "%";
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var targets = document.querySelectorAll("[data-reveal], .section-head, [data-timeline]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add("in");
        var pct = el.querySelector && el.querySelector("[data-count]");
        if (pct) setTimeout(function () { countUp(pct); }, 300);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    // very old browsers: just show everything
    targets.forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll("[data-count]").forEach(countUp);
  }

  // tell the CSS that the script is running, so the fallback is not needed
  document.documentElement.classList.add("ready");

  /* ---------- Typing effect in the hero ---------- */
  var typedEl = document.getElementById("typed");
  var words = ["Frontend Developer", "Backend Developer", "Database Developer", "Web Designer"];
  if (reduceMotion) {
    typedEl.textContent = words[0];
  } else {
    var w = 0, c = 0, deleting = false;
    (function tick() {
      var word = words[w];
      typedEl.textContent = word.slice(0, c);
      var delay = deleting ? 45 : 95;
      if (!deleting && c === word.length) { deleting = true; delay = 1400; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      c += deleting ? -1 : 1;
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Footer year ---------- */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
