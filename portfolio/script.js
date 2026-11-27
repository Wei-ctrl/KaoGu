(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme (D key) ---------- */
  try {
    var saved = localStorage.getItem("wei-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}

  function toggleTheme() {
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("wei-theme", next); } catch (e) {}
  }

  /* ---------- Header colour over dark sections ---------- */
  var header = document.querySelector(".site-header");
  var darkSections = Array.prototype.slice.call(document.querySelectorAll(".band, .footer"));
  var menu = document.getElementById("menu");

  function updateHeader() {
    var probe = header.getBoundingClientRect().top + header.offsetHeight / 2;
    var onDark = !menu.hidden || darkSections.some(function (s) {
      var r = s.getBoundingClientRect();
      return r.top <= probe && r.bottom >= probe;
    });
    header.classList.toggle("on-dark", onDark);
  }

  /* ---------- Menu ---------- */
  var menuToggle = document.getElementById("menu-toggle");

  function setMenu(open) {
    menu.hidden = !open;
    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
    updateHeader();
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }

  menuToggle.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) setMenu(false);
  });

  /* ---------- Shortcuts dialog ---------- */
  var dialog = document.getElementById("shortcuts");

  function openShortcuts() {
    if (dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }
  function closeShortcuts() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  document.querySelectorAll("[data-open-shortcuts]").forEach(function (b) {
    b.addEventListener("click", openShortcuts);
  });
  dialog.querySelector("[data-close-shortcuts]").addEventListener("click", closeShortcuts);
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) closeShortcuts();
  });

  /* ---------- Keyboard ---------- */
  var jumps = { w: "work", s: "services", t: "toolbox", a: "about", c: "contact" };
  var heroKey = document.querySelector(".hero-key");

  function goTo(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Control") {
      if (heroKey) heroKey.classList.add("is-down");
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;

    if (e.key === "?") { e.preventDefault(); openShortcuts(); return; }
    if (dialog.open) return;
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuToggle.focus(); return; }
    if (e.key === "ArrowUp" && e.shiftKey) { e.preventDefault(); goTo("top"); return; }

    var k = (e.key || "").toLowerCase();
    if (k === "m") { setMenu(menu.hidden); return; }
    if (k === "d") { toggleTheme(); return; }
    if (jumps[k]) {
      e.preventDefault();
      if (!menu.hidden) setMenu(false);
      goTo(jumps[k]);
    }
  });

  document.addEventListener("keyup", function (e) {
    if (e.key === "Control" && heroKey) heroKey.classList.remove("is-down");
  });
  window.addEventListener("blur", function () {
    if (heroKey) heroKey.classList.remove("is-down");
  });

  /* ---------- Highlighter marks ---------- */
  if (!reduce) root.classList.add("js-marks");

  var ctaMarks = document.querySelectorAll("[data-mark]");
  if (reduce || !("IntersectionObserver" in window)) {
    ctaMarks.forEach(function (m) { m.classList.add("on"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("on");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.6 });
    ctaMarks.forEach(function (m) { io.observe(m); });
  }

  /* ---------- Statement fills in as you scroll ---------- */
  var scrub = document.querySelector("[data-scrub]");
  var words = [];
  var scrubMarks = [];

  function splitWords(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var s = document.createElement("span");
            s.className = "w";
            s.textContent = part;
            frag.appendChild(s);
            words.push(s);
          }
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) {
        splitWords(n);
      }
    });
  }

  function updateScrub() {
    var r = scrub.getBoundingClientRect();
    var vh = window.innerHeight;
    var start = vh * 0.88;
    var end = vh * 0.4;
    var p = (start - r.top) / (start - end + r.height);
    p = Math.min(1, Math.max(0, p));
    var lit = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle("on", i < lit); });
    scrubMarks.forEach(function (m) {
      var ws = m.querySelectorAll(".w");
      m.classList.toggle("on", ws.length > 0 && ws[ws.length - 1].classList.contains("on"));
    });
  }

  if (scrub && !reduce) {
    splitWords(scrub);
    scrubMarks = Array.prototype.slice.call(scrub.querySelectorAll("mark"));
    root.classList.add("js-scrub");
  } else {
    scrub = null;
  }

  /* ---------- One scroll loop for everything ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateHeader();
      if (scrub) updateScrub();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateHeader();
  if (scrub) updateScrub();

  /* ---------- Principles carousel ---------- */
  var car = document.querySelector("[data-carousel]");
  if (car) {
    var slides = Array.prototype.slice.call(car.querySelectorAll(".slide"));
    var cur = car.querySelector("[data-current]");
    var bar = car.querySelector("[data-bar]");
    var index = 0;
    var timer = null;
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };

    car.querySelector("[data-total]").textContent = pad(slides.length);
    bar.style.width = 100 / slides.length + "%";

    var show = function (n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, j) { s.classList.toggle("is-active", j === index); });
      cur.textContent = pad(index + 1);
      bar.style.transform = "translateX(" + index * 100 + "%)";
    };
    var restart = function () {
      clearInterval(timer);
      if (!reduce) timer = setInterval(function () { show(index + 1); }, 7000);
    };

    car.querySelector("[data-prev]").addEventListener("click", function () { show(index - 1); restart(); });
    car.querySelector("[data-next]").addEventListener("click", function () { show(index + 1); restart(); });
    car.addEventListener("mouseenter", function () { clearInterval(timer); });
    car.addEventListener("mouseleave", restart);
    car.addEventListener("focusin", function () { clearInterval(timer); });
    show(0);
    restart();
  }

  /* ---------- What I do: list drives the preview ---------- */
  var svcs = Array.prototype.slice.call(document.querySelectorAll(".svc"));
  var previews = Array.prototype.slice.call(document.querySelectorAll(".pv"));
  var canHover = window.matchMedia("(hover: hover)").matches;

  function setService(n) {
    svcs.forEach(function (b, j) {
      var on = j === n;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    previews.forEach(function (p, j) { p.classList.toggle("is-active", j === n); });
  }

  svcs.forEach(function (b, j) {
    b.addEventListener("click", function () { setService(j); });
    if (canHover) b.addEventListener("mouseenter", function () { setService(j); });
    b.addEventListener("keydown", function (e) {
      var step = 0;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") step = 1;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") step = -1;
      if (!step || e.shiftKey) return;
      e.preventDefault();
      var n = (j + step + svcs.length) % svcs.length;
      setService(n);
      svcs[n].focus();
    });
  });
  if (svcs.length) setService(0);

  /* ---------- Stat chips: duplicate once for a seamless loop ---------- */
  if (!reduce) {
    document.querySelectorAll("[data-marquee] .chips").forEach(function (ul) {
      Array.prototype.slice.call(ul.children).forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        ul.appendChild(c);
      });
    });
  }
})();
