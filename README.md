# 🌐 Personal Portfolio — Marco Filippelli

> A fast, responsive, vanilla-built portfolio for a Computer Science student who cares about both code and interface.

This repository contains my personal website: a single-page portfolio built from scratch with **HTML5, CSS3 and Vanilla JavaScript**. No frameworks, no build step — just clean, accessible, performant front-end.

## 📖 About

The site is designed as a living showcase of my work, my background and my current focus. It includes:

- A **hero section** with a short introduction and clear calls to action.
- An **About** section covering my education and my approach to development.
- A **Skills** grid that reflects what I actually use: Python, C, JavaScript, HTML, CSS, Git, web and mobile development.
- A **Projects** section linking to the repositories I care about.
- A **Contact** section with placeholder contacts, ready to be replaced when needed.

The whole thing is theme-aware (dark/light), mobile-friendly and built with progressive enhancement in mind.

## ✨ Features

- **Dark / Light theme** — persisted in `localStorage` and synced with `prefers-color-scheme`.
- **Responsive layout** — from small phones to wide desktops.
- **Mobile navigation sheet** — accessible, animated, with scrim and `Esc`-to-close.
- **Scroll-spy navigation** — highlights the current section via `IntersectionObserver`.
- **Reveal-on-scroll animations** — subtle, and fully disabled under `prefers-reduced-motion`.
- **Zero dependencies** — no framework, no bundler, no runtime overhead.
- **Accessible** — semantic HTML, `aria-expanded`, `aria-hidden`, focus-visible styles.

## 🛠 Tech Stack

- **HTML5** — semantic structure, meta tags, SVG sprite.
- **CSS3** — custom properties, `color-mix()`, `backdrop-filter`, grid, flexbox, clamp().
- **Vanilla JavaScript (ES6+)** — theme handling, menu logic, IntersectionObserver, localStorage.
- **Git / GitHub** — version control and hosting.

## 🚀 Getting Started

No build tools required.

```bash
git clone https://github.com/Kcisti/personal-portfolio.git
cd personal-portfolio