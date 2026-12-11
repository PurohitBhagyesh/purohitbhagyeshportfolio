# Purohit Bhagyesh — Software Developer Portfolio

> **Demo Preview:** Initial portfolio website demo for **Purohit Bhagyesh (Software Developer)**, ready for deployment and iterative customization.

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

### What's in This Demo

- **Header & Hero Lockup:** Features **Purohit Bhagyesh** · **Software Developer** prominently in both the persistent site header and hero banner, alongside a subtle demo status indicator.
- **Adaptive Navigation & Scrollspy:** Single semantic `<nav>` landmark that switches seamlessly between an inline header bar and a native `popover="auto"` menu with CSS Anchor Positioning fallback and active-section tracking.
- **Light & Dark Theme Support:** System-first `color-scheme: light dark` using CSS `light-dark()` tokens, FOUC prevention, and an accessible two-state theme override toggle.
- **Featured Projects & Interactive Filtering:** Showcases real public projects across Web, AI/Automation, and macOS/Swift with category filters and a native `<dialog>` quick-preview modal.
- **Capabilities & Stack:** Overview of core engineering areas (Frontend & Interactive Web, Python Automation & AI, Native macOS Apps).
- **Demo Contact Section:** Accessible contact form with validation and instant demo feedback (no backend required for the preview).

---

## Project Structure

```text
.
├── index.html      # Semantic document structure, landmarks, metadata & Open Graph tags
├── styles.css      # Design tokens, light-dark() themes, responsive layout & motion rules
├── app.js          # Theme toggle, adaptive nav measurement, scrollspy, filters & modal
├── favicon.svg     # Monogram SVG favicon
└── README.md       # Project documentation
```

---

## Local Preview

Since this demo uses standard web platform APIs with zero build dependencies, you can preview it with any local static server:

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

---

## Deployment

Connected to Vercel for [`https://purohitbhagyesh.devs.li`](https://purohitbhagyesh.devs.li):

1. Push commits to the `main` branch of `PurohitBhagyesh/purohitbhagyeshportfolio`.
2. Vercel serves the root directory (`./`) directly with **Framework Preset: Other** (no build command or custom output directory required).

---

## Next Steps (Post-Demo)

- [ ] Connect the contact form to an email/form backend (e.g., Formspree, Resend, or a Vercel Serverless Function).
- [ ] Add project screenshots or interactive previews and downloadable resume/CV.
- [ ] Expand case studies and metrics as new projects ship.
