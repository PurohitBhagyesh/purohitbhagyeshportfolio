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

## Design System (50/50 Nude & Mist Blue)

Built on an Apple-inspired aesthetic paired with the [`unslop`](.agents/skills/unslop/SKILL.md) craft discipline and a **50/50 split of Nude (`#bca88e`) and Mist Blue (`#e3e8e9`)** (avoiding stark `#000000` black or `#ffffff` white in screen palettes):

- **50% Mist Blue:** `#e3e8e9` (Light) / `#1b2226` (Dark) — Header, Hero content, Projects, Contact, and Resume canvas
- **50% Nude:** `#bca88e` (Light) / `#2a231b` (Dark) — Hero 3D stage, About, Skills, and Footer bands
- **Typography & Surfaces:** SF Pro system font stack paired with SF/JetBrains Mono, seamless tonal section transitions without horizontal divider lines, squircle cards, segmented pill controls, macOS window chrome, and `cubic-bezier(0.22, 1, 0.36, 1)` motion.
- **Credit:** `unslop` was created by **Damir Sokolovsky** ([@heydamir](https://x.com/heydamir)) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md            # Bug report template
│   │   └── feature_request.md       # Feature request template
│   └── PULL_REQUEST_TEMPLATE.md     # Pull request checklist
├── .agents/
│   └── skills/
│       └── unslop/                  # Imported unslop skill (SKILL.md, references/, scripts/)
├── .gitignore                       # Git ignore rules
├── LICENSE                          # MIT License (with CC BY 4.0 skill credit note)
├── CONTRIBUTING.md                  # Contribution guidelines & design checklist
├── SECURITY.md                      # Responsible vulnerability reporting policy
├── CODE_OF_CONDUCT.md               # Contributor Covenant Code of Conduct
├── index.html                       # Semantic document structure, landmarks, workbench & modal
├── resume.html                      # Printable ATS-friendly web resume
├── RESUME.md                        # Markdown resume compiled from GitHub & profile links
├── styles.css                       # 50/50 Nude & Mist Blue tokens, layout & print rules
├── app.js                           # Theme toggle, nav fit observer, workbench tabs, 3D & print
├── favicon.svg                      # Espresso-Slate & Nude PB SVG favicon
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
