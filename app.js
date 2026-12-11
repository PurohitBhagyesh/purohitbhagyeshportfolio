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
   9. Interactive Samsung-Inspired Koi Pond & Water Ripples
   ========================================================= */
const pondCanvas = document.getElementById("pond-bg");

if (pondCanvas && pondCanvas.getContext) {
  const ctx = pondCanvas.getContext("2d", { alpha: false });
  if (ctx) {
    const SEGMENTS = 10;
    const BODY_PROFILE = [0.58, 0.92, 1.0, 0.95, 0.82, 0.66, 0.50, 0.36, 0.24, 0.14];

    const KOI_MORPHS = [
      { base: "#f5f1e6", patch: "#c9532f", accent: "#173327", fin: "rgba(250, 246, 236, 0.55)" },
      { base: "#c9a44c", patch: "#e0be68", accent: "#8c6518", fin: "rgba(224, 190, 104, 0.48)" },
      { base: "#f2ede1", patch: "#c75534", accent: "#006039", fin: "rgba(242, 237, 225, 0.5)" },
      { base: "#1d523c", patch: "#c9a44c", accent: "#d97742", fin: "rgba(180, 208, 192, 0.42)" },
      { base: "#d69e3e", patch: "#f5f0e2", accent: "#a84426", fin: "rgba(235, 200, 128, 0.46)" },
      { base: "#f4f0e6", patch: "#c9a44c", accent: "#c9532f", fin: "rgba(248, 244, 234, 0.52)" }
    ];

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = 1;
    let pebbles = [];
    const ripples = [];
    const kois = [];
    let rafId = 0;
    let lastTime = performance.now();
    let ambientTimer = 0;
    let lastMoveX = -999;
    let lastMoveY = -999;
    let lastMoveTime = 0;

    function buildPebbles() {
      const count = 9;
      pebbles = Array.from({ length: count }, (_, i) => {
        const edgeSide = i % 2 === 0 ? 0.04 + (i * 0.03) : 0.96 - (i * 0.025);
        return {
          x: viewW * ((edgeSide + i * 0.13) % 1),
          y: viewH * ((0.12 + i * 0.19) % 0.92),
          rx: 18 + (i % 4) * 11,
          ry: 13 + ((i + 1) % 3) * 8,
          rot: (i * 0.65) % Math.PI
        };
      });
    }

    function createKoi(idx) {
      const length = 78 + (idx % 3) * 20;
      const segLen = length / SEGMENTS;
      const startX = viewW * (0.14 + ((idx * 0.17) % 0.72));
      const startY = viewH * (0.16 + ((idx * 0.21) % 0.68));
      const angle = (idx * 1.15) % (Math.PI * 2);
      const baseSpeed = 34 + (idx % 3) * 9;
      const spine = Array.from({ length: SEGMENTS }, (_, s) => ({
        x: startX - Math.cos(angle) * segLen * s,
        y: startY - Math.sin(angle) * segLen * s
      }));
      return {
        morph: KOI_MORPHS[idx % KOI_MORPHS.length],
        x: startX,
        y: startY,
        angle,
        targetAngle: angle,
        speed: baseSpeed,
        baseSpeed,
        fleeBurst: 0,
        length,
        segLen,
        width: length * 0.19,
        phase: idx * 1.4,
        wanderOffset: idx * 2.3,
        spine
      };
    }

    function initPondEntities() {
      buildPebbles();
      if (kois.length === 0) {
        const fishCount = viewW < 640 ? 4 : 6;
        for (let i = 0; i < fishCount; i += 1) {
          kois.push(createKoi(i));
        }
      }
      if (motionReduced.matches && ripples.length === 0) {
        ripples.push(
          { x: viewW * 0.72, y: viewH * 0.28, r: 42, maxR: 135, speed: 65, alpha: 0.48 },
          { x: viewW * 0.72, y: viewH * 0.28, r: 74, maxR: 165, speed: 65, alpha: 0.26 }
        );
      }
    }

    function resizePond() {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      pondCanvas.width = Math.max(1, Math.floor(viewW * dpr));
      pondCanvas.height = Math.max(1, Math.floor(viewH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPebbles();
      if (motionReduced.matches) {
        renderPondFrame(performance.now(), 0);
      }
    }

    function spawnRipple(x, y, maxR = 110, speed = 78, alpha = 0.56) {
      if (ripples.length > 26) ripples.shift();
      ripples.push({ x, y, r: 6, maxR, speed, alpha });
    }

    function interactWater(x, y, isSplash) {
      if (isSplash) {
        spawnRipple(x, y, 165, 118, 0.78);
        setTimeout(() => spawnRipple(x, y, 130, 102, 0.56), 95);
        setTimeout(() => spawnRipple(x, y, 95, 86, 0.38), 190);
      } else {
        spawnRipple(x, y, 88, 68, 0.38);
      }

      const radius = isSplash ? 290 : 170;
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

      // Gentle wandering + smooth margin curve-back
      const margin = 90;
      let turnToCenter = false;
      if (koi.x < -margin || koi.x > viewW + margin || koi.y < -margin || koi.y > viewH + margin) {
        koi.targetAngle = Math.atan2(viewH * 0.5 - koi.y, viewW * 0.5 - koi.x);
        turnToCenter = true;
      } else if (koi.fleeBurst < 0.15) {
        const wave = Math.sin(nowSec * 0.45 + koi.wanderOffset) * 0.42;
        koi.targetAngle += wave * dt;
      }

      const diff = normalizeAngleDiff(koi.targetAngle, koi.angle);
      koi.angle += diff * Math.min(1, dt * (turnToCenter ? 2.4 : 3.2));

      koi.x += Math.cos(koi.angle) * koi.speed * dt;
      koi.y += Math.sin(koi.angle) * koi.speed * dt;
      koi.phase += dt * (4.2 + koi.speed * 0.085);

      koi.spine[0].x = koi.x;
      koi.spine[0].y = koi.y;

      for (let i = 1; i < SEGMENTS; i += 1) {
        const prev = koi.spine[i - 1];
        const curr = koi.spine[i];
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const baseTheta = Math.atan2(dy, dx);
        const sway = Math.sin(koi.phase - i * 0.52) * (0.045 * i);
        const theta = baseTheta + sway * 0.08;
        curr.x = prev.x + Math.cos(theta) * koi.segLen;
        curr.y = prev.y + Math.sin(theta) * koi.segLen;
      }
    }

    function getSpineOutline(koi, offsetX = 0, offsetY = 0) {
      const left = [];
      const right = [];
      for (let i = 0; i < SEGMENTS; i += 1) {
        const p = koi.spine[i];
        const next = koi.spine[Math.max(0, i - 1)];
        const prev = koi.spine[Math.min(SEGMENTS - 1, i + 1)];
        const tx = i === 0 ? Math.cos(koi.angle) : next.x - prev.x;
        const ty = i === 0 ? Math.sin(koi.angle) : next.y - prev.y;
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag;
        const ny = tx / mag;
        const halfW = koi.width * BODY_PROFILE[i];
        left.push({ x: p.x + offsetX + nx * halfW, y: p.y + offsetY + ny * halfW });
        right.push({ x: p.x + offsetX - nx * halfW, y: p.y + offsetY - ny * halfW });
      }
      return { left, right };
    }

    function traceSmoothPolygon(left, right) {
      ctx.beginPath();
      ctx.moveTo(left[0].x, left[0].y);
      for (let i = 1; i < left.length; i += 1) {
        const mx = (left[i - 1].x + left[i].x) * 0.5;
        const my = (left[i - 1].y + left[i].y) * 0.5;
        ctx.quadraticCurveTo(left[i - 1].x, left[i - 1].y, mx, my);
      }
      const tailL = left[left.length - 1];
      const tailR = right[right.length - 1];
      ctx.lineTo(tailL.x, tailL.y);
      ctx.lineTo(tailR.x, tailR.y);
      for (let i = right.length - 2; i >= 0; i -= 1) {
        const mx = (right[i + 1].x + right[i].x) * 0.5;
        const my = (right[i + 1].y + right[i].y) * 0.5;
        ctx.quadraticCurveTo(right[i + 1].x, right[i + 1].y, mx, my);
      }
      ctx.closePath();
    }

    function drawFin(anchor, dirAngle, side, size, phase, fill) {
      ctx.save();
      ctx.translate(anchor.x, anchor.y);
      ctx.rotate(dirAngle + side * (0.78 + Math.sin(phase) * 0.16));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(size * 0.45, side * size * 0.55, size * 0.9, side * size * 0.15);
      ctx.quadraticCurveTo(size * 0.4, -side * size * 0.18, 0, 0);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    }

    function drawKoi(koi, isDark) {
      const shadowOffset = isDark ? 12 : 10;
      const shadowOutline = getSpineOutline(koi, shadowOffset, shadowOffset + 2);
      ctx.fillStyle = isDark ? "rgba(1, 10, 6, 0.46)" : "rgba(9, 34, 23, 0.13)";
      traceSmoothPolygon(shadowOutline.left, shadowOutline.right);
      ctx.fill();

      // Flowing pectoral and pelvic fins
      const shoulder = koi.spine[2];
      const hip = koi.spine[5];
      const headAngle = Math.atan2(koi.spine[1].y - koi.spine[3].y, koi.spine[1].x - koi.spine[3].x);
      const hipAngle = Math.atan2(koi.spine[4].y - koi.spine[6].y, koi.spine[4].x - koi.spine[6].x);
      drawFin(shoulder, headAngle, 1, koi.length * 0.25, koi.phase, koi.morph.fin);
      drawFin(shoulder, headAngle, -1, koi.length * 0.25, koi.phase + 0.4, koi.morph.fin);
      drawFin(hip, hipAngle, 1, koi.length * 0.15, koi.phase + 1.1, koi.morph.fin);
      drawFin(hip, hipAngle, -1, koi.length * 0.15, koi.phase + 1.5, koi.morph.fin);

      // Caudal (tail) fan
      const tailTip = koi.spine[SEGMENTS - 1];
      const tailPrev = koi.spine[SEGMENTS - 2];
      const tailAngle = Math.atan2(tailTip.y - tailPrev.y, tailTip.x - tailPrev.x);
      const fanLen = koi.length * 0.24;
      const flutter = Math.sin(koi.phase * 1.15) * 0.26;
      ctx.save();
      ctx.translate(tailTip.x, tailTip.y);
      ctx.rotate(tailAngle + flutter);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(fanLen * 0.65, -fanLen * 0.56, fanLen, -fanLen * 0.36);
      ctx.quadraticCurveTo(fanLen * 0.55, 0, fanLen, fanLen * 0.36);
      ctx.quadraticCurveTo(fanLen * 0.65, fanLen * 0.56, 0, 0);
      ctx.fillStyle = koi.morph.fin;
      ctx.fill();
      ctx.restore();

      // Main tapered Koi body + clipped color patches
      const body = getSpineOutline(koi);
      ctx.save();
      traceSmoothPolygon(body.left, body.right);
      ctx.fillStyle = koi.morph.base;
      ctx.fill();
      ctx.clip();

      // Organic koi markings
      ctx.fillStyle = koi.morph.patch;
      ctx.beginPath();
      ctx.arc(koi.spine[1].x, koi.spine[1].y, koi.width * 0.92, 0, Math.PI * 2);
      ctx.arc(koi.spine[4].x + 2, koi.spine[4].y - 1, koi.width * 0.78, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = koi.morph.accent;
      ctx.beginPath();
      ctx.arc(koi.spine[3].x - 2, koi.spine[3].y + 2, koi.width * 0.42, 0, Math.PI * 2);
      ctx.arc(koi.spine[6].x, koi.spine[6].y, koi.width * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Dorsal luminous sheen along the spine
      ctx.strokeStyle = isDark ? "rgba(250, 248, 240, 0.24)" : "rgba(255, 253, 248, 0.52)";
      ctx.lineWidth = Math.max(1.5, koi.width * 0.22);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(koi.spine[1].x, koi.spine[1].y);
      for (let i = 2; i < SEGMENTS - 2; i += 1) {
        ctx.lineTo(koi.spine[i].x, koi.spine[i].y);
      }
      ctx.stroke();
      ctx.restore();

      // Tiny dark eyes near snout
      const head = koi.spine[0];
      const eyeForward = Math.cos(koi.angle) * (koi.width * 0.18);
      const eyeFwdY = Math.sin(koi.angle) * (koi.width * 0.18);
      const eyeSideX = -Math.sin(koi.angle) * (koi.width * 0.44);
      const eyeSideY = Math.cos(koi.angle) * (koi.width * 0.44);
      ctx.fillStyle = "#092217";
      ctx.beginPath();
      ctx.arc(head.x + eyeForward + eyeSideX, head.y + eyeFwdY + eyeSideY, 1.8, 0, Math.PI * 2);
      ctx.arc(head.x + eyeForward - eyeSideX, head.y + eyeFwdY - eyeSideY, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    function renderPondFrame(nowMs, dt) {
      const isDark = getEffectiveScheme() === "dark";
      const nowSec = nowMs * 0.001;

      // 1. Pond water base gradient
      const bgGrad = ctx.createLinearGradient(0, 0, viewW, viewH);
      if (isDark) {
        bgGrad.addColorStop(0, "#031810");
        bgGrad.addColorStop(0.55, "#052619");
        bgGrad.addColorStop(1, "#02130c");
      } else {
        bgGrad.addColorStop(0, "#edf2ed");
        bgGrad.addColorStop(0.55, "#dce8e0");
        bgGrad.addColorStop(1, "#cedfd4");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, viewW, viewH);

      // 2. Soft riverbed pebbles
      for (const p of pebbles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "rgba(8, 42, 28, 0.55)" : "rgba(155, 174, 162, 0.24)";
        ctx.fill();
        ctx.strokeStyle = isDark ? "rgba(201, 164, 76, 0.08)" : "rgba(252, 250, 245, 0.32)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Drifting sunlit / moonlit water caustic highlights
      ctx.save();
      const causticA = ctx.createRadialGradient(
        viewW * (0.3 + Math.sin(nowSec * 0.18) * 0.08),
        viewH * (0.28 + Math.cos(nowSec * 0.14) * 0.06),
        20,
        viewW * 0.35,
        viewH * 0.35,
        Math.max(viewW, viewH) * 0.6
      );
      if (isDark) {
        causticA.addColorStop(0, "rgba(0, 96, 57, 0.22)");
        causticA.addColorStop(0.5, "rgba(201, 164, 76, 0.07)");
        causticA.addColorStop(1, "rgba(3, 24, 16, 0)");
      } else {
        causticA.addColorStop(0, "rgba(254, 252, 245, 0.45)");
        causticA.addColorStop(0.55, "rgba(163, 126, 44, 0.07)");
        causticA.addColorStop(1, "rgba(237, 242, 237, 0)");
      }
      ctx.fillStyle = causticA;
      ctx.fillRect(0, 0, viewW, viewH);
      ctx.restore();

      // 4. Update & render Koi fish beneath water surface
      for (const koi of kois) {
        if (dt > 0) updateKoi(koi, dt, nowSec);
        drawKoi(koi, isDark);
      }

      // 5. Update & draw refractive 3D water ripples on surface
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        if (dt > 0) {
          rp.r += rp.speed * dt;
          if (rp.r >= rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }
        }
        const progress = rp.r / rp.maxR;
        const fade = rp.alpha * (1 - progress) * (1 - progress);
        if (fade <= 0.005) continue;

        // Subtle outer trough
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(77, 189, 136, ${(fade * 0.38).toFixed(3)})`
          : `rgba(0, 96, 57, ${(fade * 0.28).toFixed(3)})`;
        ctx.lineWidth = 2.6 - progress * 1.4;
        ctx.stroke();

        // Crisp inner specular crest
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, Math.max(1, rp.r - 1.5), 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(244, 241, 234, ${(fade * 0.52).toFixed(3)})`
          : `rgba(252, 250, 245, ${(fade * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1.4 - progress * 0.6;
        ctx.stroke();
      }
    }

    function pondTick(nowMs) {
      if (motionReduced.matches || document.visibilityState === "hidden") {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) * 0.001));
      lastTime = nowMs;

      ambientTimer += dt;
      if (ambientTimer > 2.4 && ripples.length < 14) {
        ambientTimer = 0;
        spawnRipple(viewW * (0.15 + Math.random() * 0.7), viewH * (0.15 + Math.random() * 0.7), 96, 62, 0.34);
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
      if (now - lastMoveTime > 42 && dist > 20) {
        lastMoveTime = now;
        lastMoveX = event.clientX;
        lastMoveY = event.clientY;
        interactWater(event.clientX, event.clientY, false);
      }
    }, { passive: true });
  }
}
