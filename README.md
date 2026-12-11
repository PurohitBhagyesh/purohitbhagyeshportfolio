# Purohit Bhagyesh — Software Developer Portfolio

> Personal portfolio and interactive web resume for **Purohit Bhagyesh (Software Developer)**, live at [https://purohitbhagyesh.devs.li](https://purohitbhagyesh.devs.li) and refined with the imported [`unslop`](.agents/skills/unslop/SKILL.md) craft workflow.

[![Live Site](https://img.shields.io/badge/Live-purohitbhagyesh.devs.li-0c202e?style=flat-square)](https://purohitbhagyesh.devs.li)
[![Resume](https://img.shields.io/badge/Resume-Online%20%26%20PDF-243847?style=flat-square)](https://purohitbhagyesh.devs.li/resume.html)
[![Zero Dependencies](https://img.shields.io/badge/Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20ES6%2B-061118?style=flat-square)](#overview)
[![License: MIT](https://img.shields.io/badge/License-MIT-3a5060?style=flat-square)](LICENSE)

## Contents

- [Connect](#connect)
- [Overview](#overview)
- [Featured Projects](#featured-projects)
- [Design System (Colorless Crystal Water + 3D Optical Glass)](#design-system-colorless-crystal-water--3d-optical-glass)
- [Project Structure](#project-structure)
- [Local Development & Verification](#local-development--verification)
- [Deployment](#deployment)

## Connect

- **Live Website:** [https://purohitbhagyesh.devs.li](https://purohitbhagyesh.devs.li)
- **Web Resume:** [https://purohitbhagyesh.devs.li/resume.html](https://purohitbhagyesh.devs.li/resume.html) ([Markdown version](RESUME.md))
- **GitHub:** [@PurohitBhagyesh](https://github.com/PurohitBhagyesh)
- **LinkedIn:** [linkedin.com/in/purohitbhgyesh](https://www.linkedin.com/in/purohitbhgyesh)
- **Instagram:** [@purohitshivam23](https://www.instagram.com/purohitshivam23/)
- **WhatsApp:** [Chat on WhatsApp](https://wa.me/917861965480)
- **Email:** [purohitunofficialbhagyesh@gmail.com](mailto:purohitunofficialbhagyesh@gmail.com)

---

## Overview

A zero-dependency personal portfolio and print-ready resume engineered with semantic HTML5, modern CSS custom properties, and modular vanilla JavaScript. There is no bundler or framework overhead—the repository deploys directly as a static site at [`https://purohitbhagyesh.devs.li`](https://purohitbhagyesh.devs.li).

### Key Capabilities

- **2D Water Wave Physics & Real Koi Pond Background:** Full-viewport `<canvas id="pond-bg">` powered by a 2D shallow-water height-field wave equation solver (`bufPrev` / `bufCurr`) over an imported river-pebble texture (`assets/water-bed.jpg`). Real top-down Koi sprites (`assets/koi-kohaku.png`, `assets/koi-platinum.png`, `assets/koi-silver.png`) swim via 14-segment spine deformation, inject tail-fin wakes, optically bend under wave gradients, and scatter smoothly when tapped or clicked—with a static `prefers-reduced-motion` fallback.
- **Colorless 3D-Edged Crystal Glass UI:** Removes colored UI accents in favor of pure colorless optical water transparency (`backdrop-filter: blur(12px) saturate(110%)`), sculpted 3D ice-glass bevel rims (`--bevel-top`, `--bevel-side`, `--bevel-bottom`, `--edge-3d`), tactile control press depth, and pointer-tracked surface tilt + edge sheen.
- **Synchronized Light & Dark Modes:** Pre-paint FOUC script and two-state theme toggle sync both `<meta name="color-scheme">` and `html[data-theme]` plus live `prefers-color-scheme` changes across Safari, Chrome, and Firefox.
- **Mobile-First Responsive Layout:** Adaptive `ResizeObserver` header pill (`is-wide` inline links vs. native `popover="auto"` drawer), symmetrical 2×2 filter grid on small viewports, vertical contact link stacking under `32rem`, generous viewport-scaled rhythm, and `100%` keyboard accessibility.
- **Full ATS-Friendly Resume:** Dedicated [resume.html](resume.html) and [RESUME.md](RESUME.md) with structured JSON-LD schema and monochrome `@media print` paper styling.

---

## Featured Projects

| Project | Category | Stack | Links |
| :--- | :--- | :--- | :--- |
| **OpenLid** | macOS / Swift | Swift, macOS, Homebrew | [Live](https://openlid.devs.li) · [Repo](https://github.com/PurohitBhagyesh/openlid) |
| **SynapseLab** | Web & Python | HTML5 / 3D, Python, Zero-Dep | [Live](https://synapselab.devs.li/) · [Repo](https://github.com/PurohitBhagyesh/synapselab) |
| **AnimeSenpai** | Web App | TypeScript, GraphQL, AniList API | [Live](https://www.animesenpai.online/) · [Repo](https://github.com/PurohitBhagyesh/anime-watch-recommendation) |
| **Classroom to Calendar Sync** | Python & AI | Python, Google APIs, Gemini AI | [Repo](https://github.com/PurohitBhagyesh/classroom-to-calendar-sync) |
| **Web Elements** | Web Toolkit | JavaScript, CSS Variables, Web Share API | [Live](https://purohitbhagyesh.github.io/web-elements/) · [Repo](https://github.com/PurohitBhagyesh/web-elements) |
| **Chibi Companion** | macOS / Swift | Swift, SwiftUI, AppKit | [Repo](https://github.com/PurohitBhagyesh/ChibiCompanion-macApp) |

---

## Design System (Colorless Crystal Water + 3D Optical Glass)

Built on a translucent crystal-water Apple interface paired with the [`unslop`](.agents/skills/unslop/SKILL.md) design workflow (without decorative accent paint or stark `#000000` / `#ffffff` screen colors):

| Mode | Optical Pond Base | Glass Panels | Primary Ink | Crystal Controls |
| :--- | :--- | :--- | :--- | :--- |
| **Light** | Sunlit Clear Water (`#e6eef3` + `water-bed.jpg`) | Clear Crystal Glass (`rgb(248 252 255 / 0.16–0.34)`) | Deep Slate Ink (`#0a151d`) | Deep Water Glass (`rgb(14 30 42 / 0.74)`) |
| **Dark** | Abyssal Night Water (`#061118` + `water-bed.jpg`) | Smoked Night Glass (`rgb(10 22 31 / 0.22–0.40)`) | Mist Ice Ink (`#ecf3f8`) | Frosted Mist Glass (`rgb(232 242 250 / 0.78)`) |

- **UI Craft Rules:** Zero horizontal divider lines (`border-block`), zero eyebrow labels, SF Pro + SF/JetBrains Mono typography, `44px+` touch targets where interactive, WCAG AAA contrast over animated water (`12.47:1–15.56:1` primary text), and `cubic-bezier(0.22, 1, 0.36, 1)` transitions.
- **Attribution:** `unslop` was created by **Damir Sokolovsky** ([@heydamir](https://x.com/heydamir)) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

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
├── assets/
│   ├── koi-kohaku.png               # Real transparent Kohaku Koi top-down sprite
│   ├── koi-platinum.png             # Real transparent Platinum Koi top-down sprite
│   ├── koi-silver.png               # Real transparent Silver Asagi Koi top-down sprite
│   └── water-bed.jpg                # Real clear spring river-pebble pond texture
├── index.html                       # Main portfolio page, JSON-LD, landmarks & preview dialog
├── resume.html                      # Printable web resume with monochrome @media print rules
├── RESUME.md                        # Markdown resume mirror
├── styles.css                       # Colorless 3D crystal glass tokens & mobile layout
├── app.js                           # 2D wave-equation water physics, spine-deformed Koi, nav & tilt
├── favicon.svg                      # Abyssal Crystal PB SVG favicon
├── og-image.svg                     # Open Graph / social preview card (1200x630)
├── google5fefb455a4f252a7.html      # Google Search Console verification file
├── robots.txt                       # Search engine crawler rules
├── sitemap.xml                      # XML sitemap for portfolio and resume pages
└── README.md                        # Repository documentation
```

---

## Local Development & Verification

Zero packages or build tools are required. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 4173
```

Then visit [http://localhost:4173](http://localhost:4173). Before committing changes, validate JavaScript syntax:

```bash
node --check app.js
```

---

## Deployment

Connected to Vercel for [`https://purohitbhagyesh.devs.li`](https://purohitbhagyesh.devs.li):

1. Push commits to the `main` branch of `PurohitBhagyesh/purohitbhagyeshportfolio`.
2. Vercel serves `./` directly with **Framework Preset: Other** (no build command or custom output directory needed).
