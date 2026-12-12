/* ==========================================================================
   BOBO MART — MERRY WORKMAS Visual Enhancement Layer
   Non-destructive UI polish: scroll progress, back-to-top, active nav,
   scroll reveal, hero image crossfade, and ambient snowfall.
   ========================================================================== */
(function () {
  "use strict";

  function initEnhancements() {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Scroll Progress Bar & Back-to-Top Button
    const progressEl = document.createElement("div");
    progressEl.id = "boboScrollProgress";
    document.body.appendChild(progressEl);

    const backBtn = document.createElement("button");
    backBtn.id = "boboBackToTop";
    backBtn.type = "button";
    backBtn.setAttribute("aria-label", "回到頂部");
    backBtn.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
    document.body.appendChild(backBtn);

    backBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });

    const headerEl = document.querySelector("header.sticky");
    let scrollTicking = false;

    function updateScrollUI() {
      scrollTicking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (scrollY / docH) * 100)) : 0;
      progressEl.style.width = pct.toFixed(2) + "%";

      backBtn.classList.toggle("show", scrollY > 600);
      if (headerEl) {
        headerEl.classList.toggle("is-scrolled", scrollY > 10);
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );
    updateScrollUI();

    // 2. Active Navigation Highlight
    const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
    const trackedSections = Array.from(document.querySelectorAll("section[id]"));
    if ("IntersectionObserver" in window && navLinks.length && trackedSections.length) {
      const navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const targetHref = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
            });
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      trackedSections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    }

    // 3. Scroll Reveal for Sections & Footer (excluding first hero section)
    const revealTargets = [];
    document.querySelectorAll("main > section").forEach(function (sec, idx) {
      if (idx > 0) revealTargets.push(sec);
    });
    const footerEl = document.querySelector("footer");
    if (footerEl) revealTargets.push(footerEl);

    if (revealTargets.length) {
      revealTargets.forEach(function (el) {
        el.classList.add("reveal");
      });

      if (prefersReduced || !("IntersectionObserver" in window)) {
        revealTargets.forEach(function (el) {
          el.classList.add("is-visible");
        });
      } else {
        const revealObserver = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealTargets.forEach(function (el) {
          revealObserver.observe(el);
        });
      }
    }

    // 3b. Staggered Card Reveals inside Product & Lineup Grids
    const cardSelectors = [
      "#productGrid > article",
      "#lineupGrid > div",
      "#snowCreamGrid > div",
      "#frozenSoapGrid > div"
    ];
    const gridCards = Array.from(document.querySelectorAll(cardSelectors.join(",")));
    if (gridCards.length) {
      gridCards.forEach(function (card, idx) {
        card.classList.add("reveal");
        card.style.setProperty("--reveal-delay", Math.min(270, (idx % 6) * 45) + "ms");
      });

      if (prefersReduced || !("IntersectionObserver" in window)) {
        gridCards.forEach(function (card) {
          card.classList.add("is-visible");
        });
      } else {
        const cardObserver = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        gridCards.forEach(function (card) {
          cardObserver.observe(card);
        });
      }
    }

    // 4. Hero Image Crossfade on Src Change
    const heroImg = document.getElementById("heroImg");
    if (heroImg && !prefersReduced && "MutationObserver" in window) {
      let lastSrc = heroImg.getAttribute("src") || "";
      let swapTimer = null;

      function clearSwap() {
        clearTimeout(swapTimer);
        window.requestAnimationFrame(function () {
          heroImg.classList.remove("hero-swap");
        });
      }

      heroImg.addEventListener("load", clearSwap);
      const heroObs = new MutationObserver(function () {
        const nextSrc = heroImg.getAttribute("src") || "";
        if (nextSrc !== lastSrc) {
          lastSrc = nextSrc;
          heroImg.classList.add("hero-swap");
          clearTimeout(swapTimer);
          swapTimer = setTimeout(clearSwap, 60);
        }
      });
      heroObs.observe(heroImg, { attributes: true, attributeFilter: ["src"] });
    }

    // 5. Ambient Snowfall Canvas
    if (!prefersReduced) {
      const snowCanvas = document.createElement("canvas");
      snowCanvas.id = "boboSnow";
      snowCanvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(snowCanvas);

      const ctx = snowCanvas.getContext("2d");
      if (ctx) {
        let width = 0;
        let height = 0;
        let flakes = [];
        let rafId = null;

        function buildFlakes() {
          const count = width < 640 ? 30 : 60;
          flakes = [];
          for (let i = 0; i < count; i++) {
            flakes.push({
              x: Math.random() * width,
              y: Math.random() * height,
              r: 1 + Math.random() * 2,
              vy: 0.4 + Math.random() * 0.9,
              vx: (Math.random() - 0.5) * 0.3,
              phase: Math.random() * Math.PI * 2,
              alpha: 0.4 + Math.random() * 0.5
            });
          }
        }

        function resizeSnow() {
          width = snowCanvas.width = window.innerWidth;
          height = snowCanvas.height = window.innerHeight;
          buildFlakes();
        }

        function tickSnow() {
          if (document.hidden) {
            rafId = null;
            return;
          }
          ctx.clearRect(0, 0, width, height);
          for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            f.phase += 0.015;
            f.x += f.vx + Math.sin(f.phase) * 0.35;
            f.y += f.vy;

            if (f.y > height + 4) {
              f.y = -4;
              f.x = Math.random() * width;
            }
            if (f.x > width + 4) f.x = -4;
            else if (f.x < -4) f.x = width + 4;

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, " + f.alpha.toFixed(2) + ")";
            ctx.fill();
          }
          rafId = window.requestAnimationFrame(tickSnow);
        }

        resizeSnow();
        window.addEventListener("resize", resizeSnow, { passive: true });
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden && rafId === null) {
            rafId = window.requestAnimationFrame(tickSnow);
          }
        });
        rafId = window.requestAnimationFrame(tickSnow);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEnhancements);
  } else {
    initEnhancements();
  }
})();
