# Purohit Bhagyesh — Software Developer Portfolio

> Personal portfolio website for **Purohit Bhagyesh (Software Developer)**, live at [https://purohitbhagyesh.devs.li](https://purohitbhagyesh.devs.li) and refined with the imported [`unslop`](.agents/skills/unslop/SKILL.md) design skill.

- **Live Website:** [https://purohitbhagyesh.devs.li](https://purohitbhagyesh.devs.li)
- **Repository:** [https://github.com/PurohitBhagyesh/purohitbhagyeshportfolio](https://github.com/PurohitBhagyesh/purohitbhagyeshportfolio)
- **GitHub:** [@PurohitBhagyesh](https://github.com/PurohitBhagyesh)
- **LinkedIn:** [linkedin.com/in/purohitbhgyesh](https://www.linkedin.com/in/purohitbhgyesh)
- **Instagram:** [@purohitshivam23](https://www.instagram.com/purohitshivam23/)
- **WhatsApp:** [Chat on WhatsApp](https://wa.me/917861965480)
- **Email:** [purohitunofficialbhagyesh@gmail.com](mailto:purohitunofficialbhagyesh@gmail.com)

---

## Overview

A fast, zero-dependency personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to deploy cleanly as a static site on Vercel at [`https://purohitbhagyesh.devs.li`](https://purohitbhagyesh.devs.li) without build-step friction.

### Features

- **Header & 3D Hero Workbench:** Features **Purohit Bhagyesh** · **Software Developer** in the site header and hero section, paired with an interactive 3D geodesic lattice canvas (drag-to-orbit, pause/play, reset view) and a 3D-tilting **Shipped Software Workbench** (`OpenLid`, `SynapseLab`, `AnimeSenpai`).
- **3D Surface Depth:** Capability, project, and toolkit cards respond to pointer hover with subtle CSS `perspective` 3D tilt while respecting `prefers-reduced-motion`.
- **Adaptive Navigation:** Single semantic `<nav>` landmark that switches seamlessly between an inline header bar and a native `popover="auto"` menu with CSS Anchor Positioning fallback.
- **Light & Dark Theme Support:** System-first `color-scheme: light dark` using CSS `light-dark()` tokens on an Ink neutral ramp, FOUC prevention, and an accessible two-state theme override toggle.
- **Featured Projects & Interactive Filtering:** Showcases real public repositories across Web, Python & AI, and macOS / Swift with category filters and a native `<dialog>` quick-preview modal.
- **Capabilities & Toolkit:** Overview of core engineering areas (Web applications, Python & AI workflows, Native macOS apps).
- **Full Printable Resume:** Dedicated [resume.html](resume.html) (`https://purohitbhagyesh.devs.li/resume.html`) and [RESUME.md](RESUME.md) compiled from verified GitHub repositories and social profiles, with print-to-PDF styling.
- **Contact:** Direct links for Email, WhatsApp, LinkedIn, GitHub, and Instagram plus an accessible contact form with validation and `mailto:` handoff.

---

## Design System (Mint Green & Teal Blue — Apple 60-30-10 Color Rule)

Built on an Apple-inspired aesthetic paired with the [`unslop`](.agents/skills/unslop/SKILL.md) craft discipline and a **Mint Green (`#dbe8d8`) & Teal Blue (`#01949a`)** 60-30-10 color palette (no stark `#000000` black or `#ffffff` white in screen palettes):

- **60% Dominant Canvas:** Mint Green `#dbe8d8` (Light) / Deep Teal `#072226` (Dark)
- **30% Secondary Surfaces & Structural Cards:** `#d0e0cc`, `#eef5ec`, `#c5d8c1` (Light) / `#0a2a2f`, `#0e353b`, `#14444b` (Dark)
- **10% Accent:** Teal Blue `#01949a` / WCAG AA `#006c72` (Light) / `#2fc4ca` (Dark) reserved for primary CTAs, role accent, links, active segmented controls, and the 3D orbital mesh
- **Typography & Surfaces:** SF Pro system font stack paired with SF/JetBrains Mono, clean top navigation bar, squircle cards, segmented pill controls, macOS window chrome, and `cubic-bezier(0.22, 1, 0.36, 1)` motion.
- **Credit:** `unslop` was created by **Damir Sokolovsky** ([@heydamir](https://x.com/heydamir)) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

## Project Structure

```text
.
├── .agents/
│   └── skills/
│       └── unslop/                  # Imported unslop skill (SKILL.md, references/, scripts/)
├── index.html                       # Semantic document structure, landmarks, workbench & modal
├── resume.html                      # Printable ATS-friendly web resume
├── RESUME.md                        # Markdown resume compiled from GitHub & profile links
├── styles.css                       # Mint Green & Teal Blue 60-30-10 tokens, layout & print rules
├── app.js                           # Theme toggle, nav fit observer, workbench tabs, 3D & print
├── favicon.svg                      # Deep Teal & Mint Green PB SVG favicon
├── og-image.svg                     # Open Graph / social preview card (1200x630)
├── google5fefb455a4f252a7.html      # Google Search Console site verification file
├── robots.txt                       # Search engine crawler directives
├── sitemap.xml                      # XML sitemap for portfolio and resume pages
└── README.md                        # Project documentation
```

---

## Local Preview

Since this site uses standard web platform APIs with zero build dependencies, preview it locally with any static server:

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

---

## Deployment

Connected to Vercel for [`https://purohitbhagyesh.devs.li`](https://purohitbhagyesh.devs.li):

1. Push commits to the `main` branch of `PurohitBhagyesh/purohitbhagyeshportfolio`.
2. Vercel serves the root directory (`./`) directly with **Framework Preset: Other** (no build command or custom output directory required).
