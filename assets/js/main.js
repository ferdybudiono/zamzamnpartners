/* ==========================================================================
   Zam Zam & Partners — interactions & reveal animations
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canAnimate = typeof Element !== "undefined" && "animate" in Element.prototype;

  /* ---------- Mobile navigation ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.querySelector(".nav-toggle");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1000) closeNav();
    });
  }

  /* ---------- Sticky header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal animations ---------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const revealGroups = Array.from(document.querySelectorAll("[data-reveal-group]"));

  function settle(el) {
    el.classList.add("is-revealed");
  }

  function animate(el, delay) {
    if (reduceMotion || !canAnimate) {
      settle(el);
      return;
    }

    const variant = el.getAttribute("data-reveal");
    let from = { opacity: 0, transform: "translateY(22px)" };

    if (variant === "zoom") from = { opacity: 0, transform: "scale(.96)" };
    else if (variant === "left") from = { opacity: 0, transform: "translateX(-24px)" };
    else if (variant === "right") from = { opacity: 0, transform: "translateX(24px)" };
    else if (variant === "fade") from = { opacity: 0, transform: "none" };

    const animation = el.animate(
      [from, { opacity: 1, transform: "none" }],
      {
        duration: 700,
        delay: delay || 0,
        easing: "cubic-bezier(.22,.61,.36,1)",
        fill: "both"
      }
    );
    const finish = () => {
      settle(el);
      animation.cancel();
    };
    animation.addEventListener("finish", finish, { once: true });
  }

  function revealGroup(group) {
    Array.from(group.children).forEach(settle);
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);

        visible.forEach((entry, index) => {
          const el = entry.target;

          if (el.hasAttribute("data-reveal")) {
            const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) * 1000 || 0;
            animate(el, delay);
          } else {
            animate(el, Math.min(index * 70, 350));
          }

          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealGroups.forEach((group) => {
      Array.from(group.children).forEach((child) => observer.observe(child));
    });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealGroups.forEach(revealGroup);
    revealItems.forEach(settle);
  }

  /* ---------- Number counters ---------- */
  const counters = Array.from(document.querySelectorAll("[data-count]"));

  function runCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    if (!Number.isFinite(target)) return;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ---------- Active nav link ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  if ("IntersectionObserver" in window && sections.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const hash = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === hash);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let lastFocused = null;

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Pratinjau gambar";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    const closeBtn = lightbox.querySelector(".lightbox__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.getAttribute("data-lightbox"), trigger.getAttribute("data-caption"));
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((btn) => {
      btn.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  /* ---------- Current year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
