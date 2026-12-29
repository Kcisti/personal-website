(() => {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* Tema */
  const root = document.documentElement;
  const THEME_KEY = "mf-theme";
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

  function setTheme(theme, persist = true) {
    root.dataset.theme = theme;
    if (persist) localStorage.setItem(THEME_KEY, theme);

    const meta = $('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#f2f2f7" : "#000000");
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  setTheme(savedTheme || (prefersLight ? "light" : "dark"), false);

  $(".nav__theme")?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  /* Menu mobile */
  const toggle = $(".nav__toggle");
  const sheet = $("#mobile-menu");
  const scrim = $("#scrim");
  const body = document.body;

  let scrimTimer = null;

  function setMenu(open) {
    toggle?.setAttribute("aria-expanded", String(open));
    sheet?.setAttribute("aria-hidden", String(!open));
    sheet?.classList.toggle("is-open", open);

    // se riapri il menu entro 300ms, annulla il timer che stava per nascondere lo scrim
    if (scrimTimer) {
      clearTimeout(scrimTimer);
      scrimTimer = null;
    }

    if (open) {
      if (scrim) {
        scrim.hidden = false;
        requestAnimationFrame(() => scrim.classList.add("is-visible"));
      }
      body.classList.add("is-locked");
    } else {
      if (scrim) {
        scrim.classList.remove("is-visible");
        scrimTimer = setTimeout(() => {
          scrim.hidden = true;
          scrimTimer = null;
        }, 300);
      }
      body.classList.remove("is-locked");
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
    if (e.key === "Escape") setMenu(false);
  });

  /* Link di navigazione: lascio fare allo scroll nativo */
  const navLinks = $$(".nav__link");
  const linkMap = new Map(
    navLinks.map((a) => [a.getAttribute("href").slice(1), a])
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");

      if (toggle?.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  });

  /* Scroll spy: osservo solo le sezioni con un link in nav, così #skills non resta orfana */
  const sections = $$("main section[id]").filter((s) => linkMap.has(s.id));

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((a) => a.classList.remove("is-active"));
          linkMap.get(entry.target.id)?.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* Reveal on scroll */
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
    // se IntersectionObserver non c'è, mostra tutto subito
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Chiudi il menu se si passa a desktop */
  const mq = window.matchMedia("(min-width: 721px)");
  mq.addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  /* Anno nel footer */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();