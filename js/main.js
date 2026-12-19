// YefsaTech site scripts
// 1. This site is a normal website (not an app). Clear the old root service worker for returning visitors.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(function (regs) {
    regs.forEach(function (r) { if (r.scope === location.origin + "/") r.unregister(); });
  }).catch(function () {});
}

// 2. Copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Scroll reveal
(function () {
      var blocks = document.querySelectorAll(
        ".hero-art, .service-card, .about-visual, .about-copy, .contact-card, .product-card"
      );

      blocks.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.setProperty("--d", (i % 3) * 100 + "ms");
      });

      var reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduce || !("IntersectionObserver" in window)) {
        blocks.forEach(function (el) {
          el.classList.add("in");
        });
        return;
      }

      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      blocks.forEach(function (el) {
        io.observe(el);
      });
    })();

// 4. Projects background slideshow
// Smooth products background slideshow.
    (function () {
      const section = document.querySelector('.products-section');
      if (!section) return;

      const imageFiles = [
        '/assets/images/projects-bg-3.jpg',
        '/assets/images/projects-bg-2.jpg',
        '/assets/images/projects-bg-1.jpg',
        '/assets/images/projects-bg-4.jpg'
      ];

      // Preload images in their listed order before starting the slideshow.
      Promise.all(imageFiles.map((src) => new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(src);
        image.onerror = () => resolve(null);
        image.src = src;
      }))).then((results) => {
        const loadedImages = results.filter(Boolean);
        if (loadedImages.length < 2) return;

        let currentIndex = 0;
        let transitioning = false;
        section.style.setProperty('--products-slide-a', `url("${loadedImages[0]}")`);
        section.style.setProperty('--products-slide-b', `url("${loadedImages[1]}")`);

        function showNextImage() {
          if (transitioning) return;
          transitioning = true;

          const nextIndex = (currentIndex + 1) % loadedImages.length;
          section.style.setProperty('--products-slide-b', `url("${loadedImages[nextIndex]}")`);

          // Start the fade on the next paint, so the browser has the new image ready.
          requestAnimationFrame(() => {
            requestAnimationFrame(() => section.classList.add('show-next'));
          });

          function finishFade(event) {
            if (event.target !== section || event.propertyName !== 'opacity' || event.pseudoElement !== '::after') return;
            section.removeEventListener('transitionend', finishFade);

            // The incoming image is now fully visible. Update the hidden layer,
            // then reset the fade without changing what visitors see.
            section.style.setProperty('--products-slide-a', `url("${loadedImages[nextIndex]}")`);
            section.classList.remove('show-next');
            currentIndex = nextIndex;
            const followingIndex = (currentIndex + 1) % loadedImages.length;
            section.style.setProperty('--products-slide-b', `url("${loadedImages[followingIndex]}")`);
            transitioning = false;
          }

          section.addEventListener('transitionend', finishFade);
        }

        // Keep each background on screen for 6 seconds before fading to the next.
        window.setInterval(showNextImage, 6000);
      });
    })();

// 5. Menu (3-bar button, top right)
(function () {
  var btn = document.getElementById("menuToggle");
  var menu = document.getElementById("siteMenu");
  if (!btn || !menu) return;
  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); btn.focus(); } });
})();

// 6. Header theme switch and quick actions dock: Chat and Billing
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("headerThemeToggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(light) {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    if (metaTheme) metaTheme.setAttribute("content", light ? "#f5f8fd" : "#0b1220");
    if (!themeBtn) return;
    themeBtn.setAttribute("aria-checked", light ? "true" : "false");
    var thumbIcon = themeBtn.querySelector(".theme-switch-thumb i");
    if (thumbIcon) thumbIcon.className = "fa-solid " + (light ? "fa-sun" : "fa-moon");
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.title = light ? "Switch to dark theme" : "Switch to light theme";
  }
  applyTheme(root.dataset.theme === "light");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var light = root.dataset.theme !== "light";
    applyTheme(light);
    if (window.ytSaveTheme) window.ytSaveTheme(light);
  });

  var openSheet = null, opener = null;
  function show(sheet, btn) {
    if (!sheet) return;
    opener = btn; openSheet = sheet;
    sheet.hidden = false;
    document.body.classList.add("sheet-open");
    var x = sheet.querySelector("[data-close]"); if (x) x.focus();
  }
  function hide() {
    if (!openSheet) return;
    openSheet.hidden = true; openSheet = null;
    document.body.classList.remove("sheet-open");
    if (opener) opener.focus();
  }
  var chatBtn = document.getElementById("dockChat"), billBtn = document.getElementById("dockBilling");
  var chatSheet = document.getElementById("chatSheet"), billSheet = document.getElementById("billSheet");
  if (chatBtn) chatBtn.addEventListener("click", function () {
    var f = document.getElementById("chatFrame");
    if (f && !f.getAttribute("src")) f.setAttribute("src", f.getAttribute("data-src"));
    show(chatSheet, chatBtn);
  });
  if (billBtn) billBtn.addEventListener("click", function () { show(billSheet, billBtn); });
  var homeBtn = document.getElementById("dockHome");
  if (homeBtn) homeBtn.addEventListener("click", function () {
    hide();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", hide); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
})();

// 7. Cookie choice (Only essential / Accept all). The choice itself is the one essential item stored.
(function () {
  var KEY = "yt_consent", box = document.getElementById("consent");
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function currentTheme() { return document.documentElement.dataset.theme === "light" ? "light" : "dark"; }
  window.ytSaveTheme = function (light) {
    var v = light ? "light" : "dark";
    try {
      if (get(KEY) === "all") { localStorage.setItem("yt_theme", v); sessionStorage.removeItem("yt_theme"); }
      else { sessionStorage.setItem("yt_theme", v); }
    } catch (e) {}
  };
  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    try {
      if (v === "all") { localStorage.setItem("yt_theme", currentTheme()); sessionStorage.removeItem("yt_theme"); }
      else { localStorage.removeItem("yt_theme"); sessionStorage.setItem("yt_theme", currentTheme()); }
    } catch (e) {}
    if (box) box.hidden = true;
  }
  if (!box) return;
  if (!get(KEY)) box.hidden = false;
  document.getElementById("consentAll").addEventListener("click", function () { choose("all"); });
  document.getElementById("consentEssential").addEventListener("click", function () { choose("essential"); });
})();
