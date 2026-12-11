// Conditional polyfill for browsers lacking native Popover API
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

/* =========================================================
   1. Two-State Color Scheme Toggle (System Default + Override)
   ========================================================= */
const schemeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggle = document.getElementById("theme-toggle");
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkQuery.matches ? "dark" : "light";
}

function getEffectiveScheme() {
  const forced = document.documentElement.dataset.theme;
  if (forced === "light" || forced === "dark") return forced;
  const content = schemeMeta?.getAttribute("content");
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

let onThemeChanged = null;

function syncThemeToggleState() {
  const isDark = getEffectiveScheme() === "dark";
  themeToggle?.setAttribute("aria-pressed", String(isDark));
  onThemeChanged?.();
}

function applyStoredScheme(value) {
  const normalized = value === "light" || value === "dark" ? value : "light dark";
  schemeMeta?.setAttribute("content", normalized);
  if (normalized === "light" || normalized === "dark") {
    document.documentElement.dataset.theme = normalized;
  } else {
    delete document.documentElement.dataset.theme;
  }
  syncThemeToggleState();
}

syncThemeToggleState();
darkQuery.addEventListener("change", syncThemeToggleState);

themeToggle?.addEventListener("click", () => {
  const targetScheme = getEffectiveScheme() === "dark" ? "light" : "dark";
  const systemScheme = getSystemScheme();

  try {
    if (targetScheme === systemScheme) {
      localStorage.removeItem("color-scheme");
      applyStoredScheme("light dark");
    } else {
      localStorage.setItem("color-scheme", targetScheme);
      applyStoredScheme(targetScheme);
    }
  } catch {
    applyStoredScheme(targetScheme === systemScheme ? "light dark" : targetScheme);
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyStoredScheme(event.newValue);
  }
});

/* =========================================================
   2. Adaptive Navbar (Inline when wide, Popover when narrow)
   ========================================================= */
const siteHeader = document.querySelector(".site-header");
const headerInner = document.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");

if (siteHeader && headerInner && siteMenu) {
  let lastCollapsedWidth = 0;

  const updateNavLayout = () => {
    const isCurrentlyWide = siteHeader.classList.contains("is-wide");
    const currentWidth = headerInner.clientWidth;

    if (!isCurrentlyWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
      return;
    }

    const wasOpen = !isCurrentlyWide && siteMenu.matches(":popover-open");
    siteHeader.classList.add("is-measuring");
    siteHeader.classList.add("is-wide");
    siteMenu.removeAttribute("popover");

    const fits = headerInner.scrollWidth <= headerInner.clientWidth;

    if (fits) {
      lastCollapsedWidth = 0;
    } else {
      siteHeader.classList.remove("is-wide");
      siteMenu.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof siteMenu.showPopover === "function") {
        siteMenu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      siteHeader.classList.remove("is-measuring");
    });
  };

  const ro = new ResizeObserver(() => updateNavLayout());
  ro.observe(siteHeader);
  ro.observe(siteMenu);
  updateNavLayout();

  siteMenu.addEventListener("click", (event) => {
    if (event.target.closest("a") && !siteHeader.classList.contains("is-wide")) {
      if (siteMenu.matches(":popover-open") && typeof siteMenu.hidePopover === "function") {
        siteMenu.hidePopover();
      }
    }
  });
}

/* =========================================================
   3. Project Filtering & Native <dialog> Quick Preview
   ========================================================= */
const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const projectsCount = document.getElementById("projects-count");

function applyProjectFilter(filterValue) {
  let visibleCount = 0;

  for (const card of projectCards) {
    const categories = (card.dataset.categories || "").split(/\s+/);
    const matches = filterValue === "all" || categories.includes(filterValue);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  for (const chip of filterChips) {
    chip.setAttribute("aria-pressed", chip.dataset.filter === filterValue ? "true" : "false");
  }

  if (projectsCount) {
    projectsCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
  }
}

for (const chip of filterChips) {
  chip.addEventListener("click", () => {
    applyProjectFilter(chip.dataset.filter || "all");
  });
}

const PROJECT_DETAILS = {
  openlid: {
    category: "macOS / Swift",
    title: "OpenLid",
    summary:
      "A lightweight macOS utility that lets MacBooks stay awake and running cleanly with the lid closed—without needing an external display.",
    highlights: [
      "Built natively in Swift for minimal background overhead",
      "Packaged with a dedicated Homebrew tap for easy installation",
      "Landing page live at openlid.devs.li"
    ],
    stack: ["Swift", "macOS", "Homebrew"],
    links: [
      { label: "Live site", href: "https://openlid.devs.li", primary: true },
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/openlid", primary: false }
    ]
  },
  synapselab: {
    category: "Web & Python",
    title: "SynapseLab",
    summary:
      "An interactive 3D neural network visualizer paired with a live Python code lab designed to help students inspect forward passes visually.",
    highlights: [
      "Hardware-accelerated 3D neural connections rendered directly in the browser",
      "Zero external runtime dependencies for instant loading",
      "Live interactive site deployed at synapselab.devs.li"
    ],
    stack: ["HTML5 / 3D", "Python", "Zero-Dep"],
    links: [
      { label: "Live site", href: "https://synapselab.devs.li/", primary: true },
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/synapselab", primary: false }
    ]
  },
  animesenpai: {
    category: "Web app",
    title: "AnimeSenpai",
    summary:
      "An independent, ad-free anime discovery catalog, seasonal airing tracker, and personal watchlist powered by the live AniList GraphQL API.",
    highlights: [
      "Strongly typed TypeScript frontend consuming AniList GraphQL queries",
      "Fast seasonal filtering and distraction-free catalog browsing",
      "Deployed in production at animesenpai.online"
    ],
    stack: ["TypeScript", "GraphQL", "AniList API"],
    links: [
      { label: "Live site", href: "https://www.animesenpai.online/", primary: true },
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/anime-watch-recommendation", primary: false }
    ]
  },
  "classroom-sync": {
    category: "Python & AI",
    title: "Classroom to Calendar Sync",
    summary:
      "Automated productivity pipeline connecting Google Classroom assignments directly to Google Calendar and Tasks with PDF deadline extraction.",
    highlights: [
      "Extracts assignment deadlines from attached course PDFs automatically",
      "Integrates Gemini AI workflows for structured homework assistance",
      "Syncs tasks across Google Classroom, Calendar, Tasks, and Gmail"
    ],
    stack: ["Python", "Google APIs", "Gemini AI"],
    links: [
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/classroom-to-calendar-sync", primary: true }
    ]
  },
  "web-elements": {
    category: "Web toolkit",
    title: "Web Elements",
    summary:
      "Zero-dependency floating web widgets tailored for indie developers and creators: direct 1-click UPI donations and native Web Share dialogs.",
    highlights: [
      "Drop-in Vanilla ES6+ and CSS custom properties with zero external SDKs",
      "Direct UPI flow with 0% platform fees and instant settlement",
      "Interactive configurator live on GitHub Pages"
    ],
    stack: ["JavaScript", "CSS Variables", "Web Share API"],
    links: [
      { label: "Live configurator", href: "https://purohitbhagyesh.github.io/web-elements/", primary: true },
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/web-elements", primary: false }
    ]
  },
  chibi: {
    category: "macOS / Swift",
    title: "Chibi Companion",
    summary:
      "An interactive desktop companion application for macOS combining SwiftUI views with native AppKit window management.",
    highlights: [
      "Interactive character state right on the macOS desktop",
      "Combines declarative SwiftUI layout with AppKit window APIs",
      "Open-source macOS application project on GitHub"
    ],
    stack: ["Swift", "SwiftUI", "AppKit"],
    links: [
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/ChibiCompanion-macApp", primary: true }
    ]
  }
};

const dialog = document.getElementById("project-dialog");
const dialogClose = document.getElementById("dialog-close");
const dialogCategory = document.getElementById("dialog-category");
const dialogTitle = document.getElementById("dialog-title");
const dialogSummary = document.getElementById("dialog-summary");
const dialogHighlights = document.getElementById("dialog-highlights");
const dialogStack = document.getElementById("dialog-stack");
const dialogLinks = document.getElementById("dialog-links");

function openProjectPreview(key) {
  const item = PROJECT_DETAILS[key];
  if (!item || !dialog) return;

  dialogCategory.textContent = item.category;
  dialogTitle.textContent = item.title;
  dialogSummary.textContent = item.summary;

  dialogHighlights.replaceChildren(
    ...item.highlights.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    })
  );

  dialogStack.replaceChildren(
    ...item.stack.map((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      return li;
    })
  );

  dialogLinks.replaceChildren(
    ...item.links.map((link) => {
      const a = document.createElement("a");
      a.className = link.primary ? "btn btn-primary" : "btn btn-secondary";
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label;
      return a;
    })
  );

  dialog.showModal();
}

for (const btn of document.querySelectorAll(".js-project-preview")) {
  btn.addEventListener("click", () => {
    openProjectPreview(btn.dataset.project);
  });
}

dialogClose?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

/* =========================================================
   4. 3D Surface Pointer Tilt
   ========================================================= */
const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!motionReduced.matches && window.matchMedia("(hover: hover)").matches) {
  for (const card of document.querySelectorAll(".pillar-card, .project-card, .skill-group")) {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const nx = (px - 0.5) * 2;
      const ny = (py - 0.5) * 2;
      card.style.setProperty("--card-rx", `${(-ny * 4).toFixed(2)}deg`);
      card.style.setProperty("--card-ry", `${(nx * 4).toFixed(2)}deg`);
      card.style.setProperty("--pointer-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--pointer-y", `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-rx", "0deg");
      card.style.setProperty("--card-ry", "0deg");
      card.style.setProperty("--pointer-x", "50%");
      card.style.setProperty("--pointer-y", "0%");
    });
  }
}

/* =========================================================
   7. Contact Form Validation & Mailto Handoff
   ========================================================= */
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  const fields = [
    {
      input: document.getElementById("contact-name"),
      error: document.getElementById("name-error"),
      message: (el) => (el.validity.valueMissing ? "Please enter your name" : "")
    },
    {
      input: document.getElementById("contact-email"),
      error: document.getElementById("email-error"),
      message: (el) => {
        if (el.validity.valueMissing) return "Please enter your email address";
        if (el.validity.typeMismatch) return "Please enter a valid email address";
        return "";
      }
    },
    {
      input: document.getElementById("contact-message"),
      error: document.getElementById("message-error"),
      message: (el) => {
        if (el.validity.valueMissing) return "Please enter a short message";
        if (el.validity.tooShort) return "Message must be at least 10 characters";
        return "";
      }
    }
  ];

  const validateField = (field) => {
    const msg = field.message(field.input);
    field.input.setCustomValidity(msg);
    field.input.setAttribute("aria-invalid", msg ? "true" : "false");
    field.error.textContent = msg;
    return !msg;
  };

  for (const field of fields) {
    let edited = false;
    field.input.addEventListener("input", () => {
      edited = true;
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
    field.input.addEventListener("blur", () => {
      if (edited) validateField(field);
    });
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    for (const field of fields) {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field.input;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(contactForm);
    const senderName = String(data.get("name") || "").trim();
    const senderEmail = String(data.get("email") || "").trim();
    const senderMessage = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${senderName}`);
    const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\n${senderMessage}`);
    window.location.href = `mailto:purohitunofficialbhagyesh@gmail.com?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.hidden = false;
      formStatus.textContent = `Opening your email client to send your message to purohitunofficialbhagyesh@gmail.com.`;
    }
    contactForm.reset();
    for (const field of fields) {
      field.input.setAttribute("aria-invalid", "false");
      field.error.textContent = "";
    }
  });
}

/* =========================================================
   8. Resume Print-to-PDF Button
   ========================================================= */
document.getElementById("print-resume")?.addEventListener("click", () => {
  window.print();
});

/* =========================================================
   9. Interactive 2D Water Wave Physics & Real Koi Pond
   ========================================================= */
const pondCanvas = document.getElementById("pond-bg");

if (pondCanvas && pondCanvas.getContext) {
  const ctx = pondCanvas.getContext("2d", { alpha: false });
  if (ctx) {
    const ASSET_PATHS = {
      bed: "assets/water-bed.jpg",
      kohaku: "assets/koi-kohaku.png",
      silver: "assets/koi-silver.png",
      platinum: "assets/koi-platinum.png"
    };

    const sprites = {};
    let redrawPending = false;

    function loadPondAsset(key, src) {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      img.addEventListener("load", () => {
        if (motionReduced.matches && !redrawPending) {
          redrawPending = true;
          requestAnimationFrame(() => {
            redrawPending = false;
            renderPondFrame(performance.now(), 0);
          });
        }
      });
      sprites[key] = img;
    }

    loadPondAsset("bed", ASSET_PATHS.bed);
    loadPondAsset("kohaku", ASSET_PATHS.kohaku);
    loadPondAsset("silver", ASSET_PATHS.silver);
    loadPondAsset("platinum", ASSET_PATHS.platinum);

    const SEGMENTS = 14;
    const KOI_SPECS = [
      { key: "kohaku", length: 146, speed: 42 },
      { key: "platinum", length: 132, speed: 38 },
      { key: "silver", length: 152, speed: 35 },
      { key: "kohaku", length: 112, speed: 47 },
      { key: "silver", length: 122, speed: 40 },
      { key: "platinum", length: 118, speed: 44 }
    ];

    const WAVE_CELL = 6;
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = 1;

    // 2D shallow-water height-field wave equation buffers
    let waveW = 0;
    let waveH = 0;
    let bufPrev = new Float32Array(0);
    let bufCurr = new Float32Array(0);
    const waveCanvas = document.createElement("canvas");
    const waveCtx = waveCanvas.getContext("2d");
    let waveImgData = null;

    const kois = [];
    let rafId = 0;
    let lastTime = performance.now();
    let waveAccum = 0;
    let ambientTimer = 0;
    let lastMoveX = -999;
    let lastMoveY = -999;
    let lastMoveTime = 0;

    function initWaveGrid() {
      waveW = Math.max(48, Math.ceil(viewW / WAVE_CELL));
      waveH = Math.max(36, Math.ceil(viewH / WAVE_CELL));
      const size = waveW * waveH;
      bufPrev = new Float32Array(size);
      bufCurr = new Float32Array(size);
      waveCanvas.width = waveW;
      waveCanvas.height = waveH;
      if (waveCtx) {
        waveImgData = waveCtx.createImageData(waveW, waveH);
      }

      if (motionReduced.matches) {
        disturbWave(viewW * 0.72, viewH * 0.28, 34, 420);
        for (let step = 0; step < 18; step += 1) {
          stepWavePhysics();
        }
      }
    }

    function disturbWave(px, py, radiusPx, strength) {
      if (!waveW || !waveH) return;
      const cx = Math.round(px / WAVE_CELL);
      const cy = Math.round(py / WAVE_CELL);
      const rad = Math.max(2, Math.round(radiusPx / WAVE_CELL));
      const rSq = rad * rad;

      const x0 = Math.max(1, cx - rad);
      const x1 = Math.min(waveW - 2, cx + rad);
      const y0 = Math.max(1, cy - rad);
      const y1 = Math.min(waveH - 2, cy + rad);

      for (let y = y0; y <= y1; y += 1) {
        const dy = y - cy;
        const row = y * waveW;
        for (let x = x0; x <= x1; x += 1) {
          const dx = x - cx;
          const d2 = dx * dx + dy * dy;
          if (d2 <= rSq) {
            const falloff = Math.cos((Math.sqrt(d2) / rad) * (Math.PI * 0.5));
            bufCurr[row + x] = Math.max(-900, Math.min(900, bufCurr[row + x] - strength * falloff * falloff));
          }
        }
      }
    }

    function stepWavePhysics() {
      if (waveW < 3 || waveH < 3) return;
      const damping = 0.978;
      for (let y = 1; y < waveH - 1; y += 1) {
        const row = y * waveW;
        const rowUp = row - waveW;
        const rowDn = row + waveW;
        for (let x = 1; x < waveW - 1; x += 1) {
          const i = row + x;
          const lap = (bufCurr[i - 1] + bufCurr[i + 1] + bufCurr[rowUp + x] + bufCurr[rowDn + x]) * 0.5;
          let next = (lap - bufPrev[i]) * damping;
          if (next > 900) next = 900;
          else if (next < -900) next = -900;
          bufPrev[i] = next;
        }
      }
      const swap = bufPrev;
      bufPrev = bufCurr;
      bufCurr = swap;
    }

    function renderWaveOverlay(isDark) {
      if (!waveCtx || !waveImgData) return;
      const data = waveImgData.data;

      // Specular highlight & refraction shadow across pure colorless water surface
      for (let y = 1; y < waveH - 1; y += 1) {
        const row = y * waveW;
        for (let x = 1; x < waveW - 1; x += 1) {
          const i = row + x;
          const dx = bufCurr[i - 1] - bufCurr[i + 1];
          const dy = bufCurr[i - waveW] - bufCurr[i + waveW];
          const light = dx * 0.72 + dy * 0.72;
          const p = i * 4;

          if (light > 1.8) {
            const alpha = Math.min(205, Math.round(light * (isDark ? 1.05 : 1.35)));
            data[p] = 246;
            data[p + 1] = 251;
            data[p + 2] = 255;
            data[p + 3] = alpha;
          } else if (light < -1.8) {
            const alpha = Math.min(135, Math.round(-light * (isDark ? 1.1 : 0.72)));
            data[p] = 6;
            data[p + 1] = 18;
            data[p + 2] = 26;
            data[p + 3] = alpha;
          } else {
            data[p + 3] = 0;
          }
        }
      }

      waveCtx.putImageData(waveImgData, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(waveCanvas, 0, 0, viewW, viewH);
      ctx.restore();
    }

    function sampleWaveGrad(px, py) {
      const gx = Math.max(1, Math.min(waveW - 2, Math.round(px / WAVE_CELL)));
      const gy = Math.max(1, Math.min(waveH - 2, Math.round(py / WAVE_CELL)));
      const i = gy * waveW + gx;
      return {
        dx: bufCurr[i - 1] - bufCurr[i + 1],
        dy: bufCurr[i - waveW] - bufCurr[i + waveW]
      };
    }

    function createKoi(idx) {
      const spec = KOI_SPECS[idx % KOI_SPECS.length];
      const scaleFactor = viewW < 640 ? 0.78 : 1;
      const length = spec.length * scaleFactor;
      const segLen = length / SEGMENTS;
      const startX = viewW * (0.12 + ((idx * 0.17) % 0.76));
      const startY = viewH * (0.14 + ((idx * 0.21) % 0.72));
      const angle = (idx * 1.15) % (Math.PI * 2);
      const spine = Array.from({ length: SEGMENTS }, (_, s) => ({
        x: startX - Math.cos(angle) * segLen * s,
        y: startY - Math.sin(angle) * segLen * s
      }));
      return {
        spriteKey: spec.key,
        x: startX,
        y: startY,
        angle,
        targetAngle: angle,
        speed: spec.speed,
        baseSpeed: spec.speed,
        fleeBurst: 0,
        length,
        segLen,
        phase: idx * 1.35,
        wanderOffset: idx * 2.1,
        wakeTimer: idx * 0.08,
        spine
      };
    }

    function initPondEntities() {
      if (kois.length === 0) {
        const fishCount = viewW < 640 ? 4 : 6;
        for (let i = 0; i < fishCount; i += 1) {
          kois.push(createKoi(i));
        }
      }
    }

    function resizePond() {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      pondCanvas.width = Math.max(1, Math.floor(viewW * dpr));
      pondCanvas.height = Math.max(1, Math.floor(viewH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initWaveGrid();
      if (motionReduced.matches) {
        renderPondFrame(performance.now(), 0);
      }
    }

    function interactWater(x, y, isSplash) {
      if (isSplash) {
        disturbWave(x, y, 26, 620);
      } else {
        disturbWave(x, y, 16, 195);
      }

      const radius = isSplash ? 290 : 165;
      for (const koi of kois) {
        const dx = koi.x - x;
        const dy = koi.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 1) {
          const away = Math.atan2(dy, dx);
          koi.targetAngle = away + (Math.random() - 0.5) * 0.35;
          koi.fleeBurst = Math.max(koi.fleeBurst, isSplash ? 1.0 : 0.42);
        }
      }
    }

    function normalizeAngleDiff(target, current) {
      let diff = target - current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      return diff;
    }

    function updateKoi(koi, dt, nowSec) {
      koi.fleeBurst = Math.max(0, koi.fleeBurst - dt * 0.72);
      const speedTarget = koi.baseSpeed * (1 + koi.fleeBurst * 2.15);
      koi.speed += (speedTarget - koi.speed) * Math.min(1, dt * 4.2);

      const margin = 100;
      let turnToCenter = false;
      if (koi.x < -margin || koi.x > viewW + margin || koi.y < -margin || koi.y > viewH + margin) {
        koi.targetAngle = Math.atan2(viewH * 0.5 - koi.y, viewW * 0.5 - koi.x);
        turnToCenter = true;
      } else if (koi.fleeBurst < 0.15) {
        const wave = Math.sin(nowSec * 0.44 + koi.wanderOffset) * 0.42;
        koi.targetAngle += wave * dt;
      }

      const diff = normalizeAngleDiff(koi.targetAngle, koi.angle);
      koi.angle += diff * Math.min(1, dt * (turnToCenter ? 2.4 : 3.2));

      koi.x += Math.cos(koi.angle) * koi.speed * dt;
      koi.y += Math.sin(koi.angle) * koi.speed * dt;
      koi.phase += dt * (4.0 + koi.speed * 0.085);

      koi.spine[0].x = koi.x;
      koi.spine[0].y = koi.y;

      for (let i = 1; i < SEGMENTS; i += 1) {
        const prev = koi.spine[i - 1];
        const curr = koi.spine[i];
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const baseTheta = Math.atan2(dy, dx);
        const sway = Math.sin(koi.phase - i * 0.45) * (0.032 * i);
        const theta = baseTheta + sway * 0.085;
        curr.x = prev.x + Math.cos(theta) * koi.segLen;
        curr.y = prev.y + Math.sin(theta) * koi.segLen;
      }

      // Gentle tail-fin physics wake on water surface
      koi.wakeTimer += dt;
      const wakeInterval = koi.fleeBurst > 0.2 ? 0.08 : 0.24;
      if (koi.wakeTimer >= wakeInterval) {
        koi.wakeTimer = 0;
        const tail = koi.spine[SEGMENTS - 1];
        if (tail.x > 0 && tail.x < viewW && tail.y > 0 && tail.y < viewH) {
          disturbWave(tail.x, tail.y, 12, koi.fleeBurst > 0.2 ? 120 : 42);
        }
      }
    }

    function drawRealKoi(koi, isDark) {
      const img = sprites[koi.spriteKey];
      const spriteReady = img && img.complete && img.naturalWidth > 0;

      // Underwater cast shadow along spine
      ctx.save();
      ctx.fillStyle = isDark ? "rgba(2, 8, 12, 0.42)" : "rgba(10, 21, 29, 0.16)";
      for (let i = 1; i < SEGMENTS - 1; i += 1) {
        const p = koi.spine[i];
        const r = Math.max(4, koi.length * 0.115 * Math.sin((i / (SEGMENTS - 1)) * Math.PI));
        ctx.beginPath();
        ctx.arc(p.x + 12, p.y + 15, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!spriteReady) return;

      // Deform the real top-down Koi PNG smoothly across curved spine segments
      // Source sprite points RIGHT: sx=0 is tail tip, sx=img.width is snout.
      const srcW = img.naturalWidth;
      const srcH = img.naturalHeight;
      const destH = koi.length * (srcH / srcW);
      const strips = SEGMENTS - 1;
      const overlap = 1.6;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.globalAlpha = isDark ? 0.90 : 0.96;

      for (let k = 0; k < strips; k += 1) {
        // Map k=0 (head) -> sx right edge, k=strips-1 (tail) -> sx left edge
        const pHead = koi.spine[k];
        const pTail = koi.spine[k + 1];
        const midX = (pHead.x + pTail.x) * 0.5;
        const midY = (pHead.y + pTail.y) * 0.5;
        const segTheta = Math.atan2(pHead.y - pTail.y, pHead.x - pTail.x);

        // Apply optical refraction offset from the real 2D water wave height-field above the fish
        const grad = sampleWaveGrad(midX, midY);
        const rx = Math.max(-7, Math.min(7, grad.dx * 0.045));
        const ry = Math.max(-7, Math.min(7, grad.dy * 0.045));

        const u0 = (strips - 1 - k) / strips;
        const u1 = (strips - k) / strips;
        const sx = Math.max(0, u0 * srcW - 1);
        const sw = Math.min(srcW - sx, (u1 - u0) * srcW + 2);
        const dw = Math.hypot(pHead.x - pTail.x, pHead.y - pTail.y) + overlap;

        ctx.save();
        ctx.translate(midX + rx, midY + ry);
        ctx.rotate(segTheta);
        ctx.drawImage(img, sx, 0, sw, srcH, -dw * 0.5, -destH * 0.5, dw, destH);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawRiverbed(isDark) {
      // Base optical water color (colorless H2O tones)
      ctx.fillStyle = isDark ? "#061118" : "#e6eef3";
      ctx.fillRect(0, 0, viewW, viewH);

      const bed = sprites.bed;
      if (bed && bed.complete && bed.naturalWidth > 0) {
        const bw = bed.naturalWidth;
        const bh = bed.naturalHeight;
        const scale = Math.max(viewW / bw, viewH / bh);
        const drawW = bw * scale;
        const drawH = bh * scale;
        const dx = (viewW - drawW) * 0.5;
        const dy = (viewH - drawH) * 0.5;

        ctx.save();
        ctx.globalAlpha = isDark ? 0.24 : 0.36;
        ctx.drawImage(bed, dx, dy, drawW, drawH);
        ctx.restore();
      }

      // Soft optical depth veil so foreground crystal glass typography maintains AAA contrast
      const veil = ctx.createLinearGradient(0, 0, 0, viewH);
      if (isDark) {
        veil.addColorStop(0, "rgba(6, 17, 24, 0.72)");
        veil.addColorStop(1, "rgba(4, 13, 19, 0.78)");
      } else {
        veil.addColorStop(0, "rgba(232, 242, 248, 0.56)");
        veil.addColorStop(1, "rgba(216, 231, 240, 0.62)");
      }
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    function renderPondFrame(nowMs, dt) {
      const isDark = getEffectiveScheme() === "dark";
      const nowSec = nowMs * 0.001;

      drawRiverbed(isDark);

      for (const koi of kois) {
        if (dt > 0) updateKoi(koi, dt, nowSec);
        drawRealKoi(koi, isDark);
      }

      renderWaveOverlay(isDark);
    }

    function pondTick(nowMs) {
      if (motionReduced.matches || document.visibilityState === "hidden") {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) * 0.001));
      lastTime = nowMs;

      // Lock wave physics step rate smoothly near 60Hz regardless of display refresh rate (120Hz ProMotion vs 60Hz)
      waveAccum += dt;
      const stepDt = 1 / 60;
      let steps = 0;
      while (waveAccum >= stepDt && steps < 3) {
        stepWavePhysics();
        waveAccum -= stepDt;
        steps += 1;
      }

      ambientTimer += dt;
      if (ambientTimer > 2.2) {
        ambientTimer = 0;
        disturbWave(viewW * (0.14 + Math.random() * 0.72), viewH * (0.14 + Math.random() * 0.72), 18, 220);
      }

      renderPondFrame(nowMs, dt);
      rafId = requestAnimationFrame(pondTick);
    }

    function startPondLoop() {
      if (motionReduced.matches) {
        renderPondFrame(performance.now(), 0);
        return;
      }
      if (!rafId && document.visibilityState !== "hidden") {
        lastTime = performance.now();
        rafId = requestAnimationFrame(pondTick);
      }
    }

    initPondEntities();
    resizePond();
    startPondLoop();

    onThemeChanged = () => {
      if (motionReduced.matches || !rafId) {
        renderPondFrame(performance.now(), 0);
      }
    };

    window.addEventListener("resize", resizePond, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") startPondLoop();
    });
    motionReduced.addEventListener("change", () => {
      if (motionReduced.matches) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        initWaveGrid();
        renderPondFrame(performance.now(), 0);
      } else {
        startPondLoop();
      }
    });

    window.addEventListener("pointerdown", (event) => {
      if (!motionReduced.matches) {
        interactWater(event.clientX, event.clientY, true);
      }
    }, { passive: true });

    window.addEventListener("pointermove", (event) => {
      if (motionReduced.matches) return;
      const now = performance.now();
      const dist = Math.hypot(event.clientX - lastMoveX, event.clientY - lastMoveY);
      if (now - lastMoveTime > 32 && dist > 14) {
        lastMoveTime = now;
        lastMoveX = event.clientX;
        lastMoveY = event.clientY;
        interactWater(event.clientX, event.clientY, false);
      }
    }, { passive: true });
  }
}
