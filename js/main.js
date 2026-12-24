/* Iliyas Ibrahim Iliyas — Portfolio interactions */

(function () {
  "use strict";

  var nav = document.getElementById("nav");
  var navLinks = document.getElementById("navLinks");
  var navToggle = document.getElementById("navToggle");

  /* --- Sticky nav state --- */
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --- Mobile menu --- */
  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* --- Scroll-spy: highlight active section --- */
  var sections = ["about", "research", "experience", "publications", "service", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var linkFor = {};
  navLinks.querySelectorAll("a").forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    linkFor[id] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll("a").forEach(function (a) { a.classList.remove("active"); });
        var link = linkFor[entry.target.id];
        if (link) link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { spy.observe(s); });

  /* --- Reveal on scroll --- */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { revealObs.observe(el); });

  /* --- Stat count-up --- */
  var counted = false;
  var stats = document.querySelector(".stats");
  if (stats) {
    var statObs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        document.querySelectorAll(".stat-num").forEach(function (el) {
          var target = parseInt(el.getAttribute("data-count"), 10);
          var start = null;
          var duration = 1200;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + "+";
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
        statObs.disconnect();
      }
    }, { threshold: 0.4 });
    statObs.observe(stats);
  }

  /* --- Publication filters --- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var pubs = document.querySelectorAll(".pub");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");
      pubs.forEach(function (pub) {
        var show = filter === "all" || pub.getAttribute("data-type") === filter;
        pub.classList.toggle("hidden", !show);
      });
    });
  });

  /* --- Footer year --- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
