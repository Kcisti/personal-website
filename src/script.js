(() => {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const toggle   = $(".nav__toggle");
  const sheet    = $("#mobile-menu");
  const scrim    = $("#scrim");
  const body     = document.body;
  const mainEl   = $("#main-content");
  const footerEl = $(".footer");

  let scrimTimer = null;
  let lastFocused = null;

  function setMenu(open) {
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.classList.toggle("opened", open);
    sheet?.setAttribute("aria-hidden", String(!open));
    sheet?.classList.toggle("is-open", open);

    if (scrimTimer) {
      clearTimeout(scrimTimer);
      scrimTimer = null;
    }

    if (mainEl)   mainEl.inert   = open;
    if (footerEl) footerEl.inert = open;

    if (open) {
      lastFocused = document.activeElement;

      if (scrim) {
        scrim.hidden = false;
        requestAnimationFrame(() => scrim.classList.add("is-visible"));
      }
      body.classList.add("is-locked");

      requestAnimationFrame(() => {
        if (sheet) $(".sheet__link", sheet)?.focus();
      });
    } else {
      if (scrim) {
        scrim.classList.remove("is-visible");
        scrimTimer = setTimeout(() => {
          scrim.hidden = true;
          scrimTimer = null;
        }, 300);
      }
      body.classList.remove("is-locked");

      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
        lastFocused = null;
      }
    }
  }

  toggle?.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  scrim?.addEventListener("click", () => setMenu(false));

  $$(".sheet__link").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
    }
  });

  const navLinks = $$(".nav__link");
  const linkMap = new Map(
    navLinks.map((a) => [a.getAttribute("href").slice(1), a])
  );

  function setActive(id) {
    navLinks.forEach((a) => {
      const active = a === linkMap.get(id);
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href").slice(1));
      if (toggle?.getAttribute("aria-expanded") === "true") setMenu(false);
    });
  });

  const sections = $$("main section[id]").filter((s) => linkMap.has(s.id));

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  const revealEls = $$(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const mq = window.matchMedia("(min-width: 721px)");
  mq.addEventListener("change", (e) => {
    if (e.matches && toggle?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
    }
  });

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();