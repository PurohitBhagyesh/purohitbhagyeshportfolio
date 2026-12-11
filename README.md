# Purohit Bhagyesh — Software Developer Portfolio

> Personal portfolio and interactive web resume for **Purohit Bhagyesh (Software Developer)**, live at [https://purohitbhagyesh.devs.li](https://purohitbhagyesh.devs.li) and refined with the imported [`unslop`](.agents/skills/unslop/SKILL.md) craft workflow.

[![Live Site](https://img.shields.io/badge/Live-purohitbhagyesh.devs.li-006039?style=flat-square)](https://purohitbhagyesh.devs.li)
[![Resume](https://img.shields.io/badge/Resume-Online%20%26%20PDF-7a5b18?style=flat-square)](https://purohitbhagyesh.devs.li/resume.html)
[![Zero Dependencies](https://img.shields.io/badge/Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20ES6%2B-041c12?style=flat-square)](#overview)
[![License: MIT](https://img.shields.io/badge/License-MIT-c9a44c?style=flat-square)](LICENSE)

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

- **Interactive Koi Pond & Rippling Water Canvas:** Full-viewport `<canvas id="pond-bg">` inspired by classic mobile live water wallpapers—rendering articulated multi-segment Koi fish, flowing fins, riverbed depth, drifting sunlit/moonlit caustics, cursor wake ripples, and tap/click splash physics that scatter nearby fish. Automatically renders a static accessible scene when `prefers-reduced-motion` is enabled and pauses in hidden tabs.
- **Transparent 3D-Edged Glass UI:** All sections and chrome float cleanly over the interactive pond with translucent blurred glass (`backdrop-filter: blur(14px) saturate(165%)`), sculpted 3D chamfered bevel borders (`--bevel-top`, `--bevel-side`, `--bevel-bottom`, `--edge-3d`), tactile control press depth, and pointer-tracked surface tilt + edge sheen.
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

## Design System (Rolex Palette + Transparent 3D Glass)

Built on an Apple-inspired translucent aesthetic paired with the [`unslop`](.agents/skills/unslop/SKILL.md) design workflow and a Rolex-inspired color system (without stark `#000000` black or `#ffffff` white in screen palettes):

| Mode | Pond Floor | Glass Panels | Primary Ink | Accent & CTA |
| :--- | :--- | :--- | :--- | :--- |
| **Light** | Crystal Ivory-Jade (`#edf2ed`–`#cedfd4`) | Warm Translucent Ivory (`rgb(252 250 245 / 0.24–0.40)`) | Deep Evergreen (`#071f14`) | Rolex Green (`#005c36`) · Heritage Gold (`#6b4e10`) |
| **Dark** | Nocturnal Evergreen (`#031810`–`#052619`) | Smoked Emerald Glass (`rgb(6 34 22 / 0.28–0.48)`) | Warm Ivory (`#f5f2eb`) | Champagne Gold (`#c9a44c` / `#d6b25e`) |

- **UI Craft Rules:** Zero horizontal divider lines (`border-block`), zero eyebrow labels, SF Pro + SF/JetBrains Mono typography, `44px+` touch targets where interactive, WCAG AA/AAA text contrast over animated water (`5.53:1–17.06:1`), and `cubic-bezier(0.22, 1, 0.36, 1)` transitions.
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
├── index.html                       # Main portfolio page, JSON-LD, landmarks & preview dialog
├── resume.html                      # Printable web resume with monochrome @media print rules
├── RESUME.md                        # Markdown resume mirror
├── styles.css                       # Transparent 3D glass tokens, Rolex palette & mobile layout
├── app.js                           # Koi pond canvas, theme sync, nav observer, filters & 3D tilt
├── favicon.svg                      # Rolex Green & Gold PB SVG favicon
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
