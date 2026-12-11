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
  const content = schemeMeta.getAttribute("content");
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

function applyStoredScheme(value) {
  schemeMeta.setAttribute("content", value === "light" || value === "dark" ? value : "light dark");
}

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
   3. Hero Interactive Workbench Switcher
   ========================================================= */
const WORKBENCH_ITEMS = {
  openlid: {
    domain: "openlid.devs.li",
    href: "https://openlid.devs.li",
    platform: "macOS · Swift · Homebrew",
    purpose: "Keep MacBooks running cleanly with the lid closed without an external display",
    state: "HTTP 200 · Public",
    repo: "https://github.com/PurohitBhagyesh/openlid"
  },
  synapselab: {
    domain: "synapselab.devs.li",
    href: "https://synapselab.devs.li/",
    platform: "Web · 3D Visualizer · Python",
    purpose: "Interactive neural network visualizer and live Python code lab with zero dependencies",
    state: "HTTP 200 · Public",
    repo: "https://github.com/PurohitBhagyesh/synapselab"
  },
  animesenpai: {
    domain: "animesenpai.online",
    href: "https://www.animesenpai.online/",
    platform: "TypeScript · GraphQL · AniList",
    purpose: "Ad-free anime discovery catalog, seasonal tracker, and personal watchlist",
    state: "HTTP 200 · Public",
    repo: "https://github.com/PurohitBhagyesh/anime-watch-recommendation"
  }
};

const wbTabs = Array.from(document.querySelectorAll(".wb-tab"));
const wbDomain = document.getElementById("wb-domain");
const wbPlatform = document.getElementById("wb-platform");
const wbPurpose = document.getElementById("wb-purpose");
const wbState = document.getElementById("wb-state");
const wbRepo = document.getElementById("wb-repo");

for (const tab of wbTabs) {
  tab.addEventListener("click", () => {
    const key = tab.dataset.wb;
    const item = WORKBENCH_ITEMS[key];
    if (!item) return;

    for (const btn of wbTabs) {
      btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
    }
    if (wbDomain) {
      wbDomain.textContent = item.domain;
      wbDomain.href = item.href;
    }
    if (wbPlatform) wbPlatform.textContent = item.platform;
    if (wbPurpose) wbPurpose.textContent = item.purpose;
    if (wbState) wbState.textContent = item.state;
    if (wbRepo) wbRepo.href = item.repo;
  });
}

/* =========================================================
   4. Scrollspy (Native scroll-target-group + IntersectionObserver fallback)
   ========================================================= */
const navLinks = Array.from(document.querySelectorAll('.site-menu a[href^="#"]'));
const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

if (CSS.supports("scroll-target-group: auto")) {
  const syncAriaCurrent = () => {
    const currentLink = document.querySelector(".site-menu a:target-current");
    for (const link of navLinks) {
      link.setAttribute("aria-current", link === currentLink ? "true" : "false");
    }
  };
  syncAriaCurrent();
  document.addEventListener("scrollend", syncAriaCurrent);
} else if (navLinks.length > 0 && trackedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          for (const link of navLinks) {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("target-current", isActive);
            link.setAttribute("aria-current", isActive ? "true" : "false");
          }
        }
      }
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  for (const section of trackedSections) {
    observer.observe(section);
  }
}

/* =========================================================
   5. Project Filtering & Native <dialog> Quick Preview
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
   6. Interactive 3D Geodesic Mesh & Surface Tilt Engine
   ========================================================= */
const heroStage = document.getElementById("hero-stage");
const canvas3d = document.getElementById("scene-3d");
const workbench3d = document.getElementById("workbench-3d");
const toggle3dBtn = document.getElementById("toggle-3d-motion");
const reset3dBtn = document.getElementById("reset-3d-view");
const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroStage && canvas3d) {
  const ctx = canvas3d.getContext("2d");
  const phi = (1 + Math.sqrt(5)) / 2;

  // Normalized icosahedron vertices + subdivided edge midpoints for a 3D lattice
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];

  const edgeSet = new Set();
  const edges = [];
  const addEdge = (a, b) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([a, b]);
    }
  };
  for (const [a, b, c] of faces) {
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  // Add tilted equatorial orbital ring points
  const ringStart = rawVerts.length;
  const ringCount = 24;
  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2;
    rawVerts.push([Math.cos(angle) * 1.32, Math.sin(angle) * 0.28, Math.sin(angle) * 1.32]);
    addEdge(ringStart + i, ringStart + ((i + 1) % ringCount));
  }

  let rotX = 0.42;
  let rotY = 0.55;
  let isPlaying = !motionReduced.matches;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let rafId = 0;

  const updateToggleLabel = () => {
    if (toggle3dBtn) {
      toggle3dBtn.textContent = isPlaying ? "Pause 3D" : "Play 3D";
    }
  };

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = heroStage.getBoundingClientRect();
    canvas3d.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas3d.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const project = ([vx, vy, vz], width, height) => {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = vx * cosY - vz * sinY;
    const z1 = vx * sinY + vz * cosY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = vy * cosX - z1 * sinX;
    const z2 = vy * sinX + z1 * cosX;

    const scaleBase = Math.min(width, height) * 0.36;
    const fov = 3.2;
    const perspective = fov / (fov + z2 + 1.4);
    return {
      x: width * 0.5 + x1 * scaleBase * perspective,
      y: height * 0.48 + y2 * scaleBase * perspective,
      z: z2,
      p: perspective
    };
  };

  const drawFrame = () => {
    if (!ctx) return;
    const rect = heroStage.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    ctx.clearRect(0, 0, width, height);

    const isDark = getEffectiveScheme() === "dark";
    const lineRgb = isDark ? "96, 165, 250" : "29, 78, 216";
    const nodeRgb = isDark ? "238, 240, 245" : "17, 24, 39";

    const projected = rawVerts.map((v) => project(v, width, height));

    const sortedEdges = edges
      .map(([a, b]) => ({
        a: projected[a],
        b: projected[b],
        depth: (projected[a].z + projected[b].z) * 0.5
      }))
      .sort((u, v) => v.depth - u.depth);

    for (const edge of sortedEdges) {
      const alpha = Math.max(0.08, Math.min(0.42, 0.28 - edge.depth * 0.1));
      ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = edge.depth < 0 ? 1.35 : 0.9;
      ctx.beginPath();
      ctx.moveTo(edge.a.x, edge.a.y);
      ctx.lineTo(edge.b.x, edge.b.y);
      ctx.stroke();
    }

    for (let i = 0; i < ringStart; i++) {
      const pt = projected[i];
      const alpha = Math.max(0.2, Math.min(0.65, 0.45 - pt.z * 0.14));
      const r = Math.max(1.8, 3.2 * pt.p);
      ctx.fillStyle = `rgba(${nodeRgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const tick = () => {
    if (isPlaying && !isDragging) {
      rotY += 0.0045;
      rotX += 0.0018;
    }
    drawFrame();
    if (isPlaying) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const startLoop = () => {
    cancelAnimationFrame(rafId);
    if (isPlaying) {
      rafId = requestAnimationFrame(tick);
    } else {
      drawFrame();
    }
  };

  resizeCanvas();
  updateToggleLabel();
  startLoop();

  new ResizeObserver(() => {
    resizeCanvas();
    drawFrame();
  }).observe(heroStage);

  themeToggle?.addEventListener("click", () => {
    requestAnimationFrame(drawFrame);
  });

  heroStage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button")) return;
    isDragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    heroStage.setPointerCapture(event.pointerId);
  });

  heroStage.addEventListener("pointermove", (event) => {
    if (isDragging) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      rotY += dx * 0.008;
      rotX += dy * 0.008;
      if (!isPlaying) drawFrame();
    }

    if (workbench3d && !motionReduced.matches && window.matchMedia("(hover: hover)").matches) {
      const rect = workbench3d.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      workbench3d.style.setProperty("--wb-rx", `${(-ny * 3.5).toFixed(2)}deg`);
      workbench3d.style.setProperty("--wb-ry", `${(nx * 4).toFixed(2)}deg`);
    }
  });

  const endDrag = () => {
    isDragging = false;
  };
  heroStage.addEventListener("pointerup", endDrag);
  heroStage.addEventListener("pointercancel", endDrag);
  heroStage.addEventListener("pointerleave", () => {
    isDragging = false;
    workbench3d?.style.setProperty("--wb-rx", "0deg");
    workbench3d?.style.setProperty("--wb-ry", "0deg");
  });

  toggle3dBtn?.addEventListener("click", () => {
    isPlaying = !isPlaying;
    updateToggleLabel();
    startLoop();
  });

  reset3dBtn?.addEventListener("click", () => {
    rotX = 0.42;
    rotY = 0.55;
    workbench3d?.style.setProperty("--wb-rx", "0deg");
    workbench3d?.style.setProperty("--wb-ry", "0deg");
    drawFrame();
  });
}

// Subtle CSS 3D pointer tilt on surface cards
if (!motionReduced.matches && window.matchMedia("(hover: hover)").matches) {
  for (const card of document.querySelectorAll(".pillar-card, .project-card, .skill-group")) {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      card.style.setProperty("--card-rx", `${(-ny * 3).toFixed(2)}deg`);
      card.style.setProperty("--card-ry", `${(nx * 3).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-rx", "0deg");
      card.style.setProperty("--card-ry", "0deg");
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
