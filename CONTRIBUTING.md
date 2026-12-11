# Contributing

Thank you for your interest in contributing to [purohitbhagyeshportfolio](https://github.com/PurohitBhagyesh/purohitbhagyeshportfolio)!

## Local Setup

No package installation or build step is required. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

## Pull Request Guidelines

1. Fork the repository and create a descriptive branch from `main`.
2. Keep changes zero-dependency (standard HTML5, modern CSS, and Vanilla ES6+).
3. Follow the existing design rules:
   - Maintain the **Mint Whisper (`#d1f2eb`), Emerald Green (`#50c878`), Royal Amethyst (`#0b6e4f`), and Dark Evergreen (`#013220`)** palette across light and dark modes.
   - Do not introduce horizontal divider lines between page sections or eyebrow labels above headings.
   - Verify WCAG AA color contrast, keyboard navigation (`:focus-visible`), and `prefers-reduced-motion` support.
4. Run a syntax check on JavaScript before committing:
   ```bash
   node --check app.js
   ```
5. Open a Pull Request describing what changed and why.
