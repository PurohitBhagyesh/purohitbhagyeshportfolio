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
    category: "01 · macOS / Swift",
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
    category: "02 · Web & Python",
    title: "SynapseLab",
    summary:
      "An interactive 3D neural network visualizer paired with a live Python code lab designed to help students inspect forward passes visually.",
    highlights: [
      "Hardware-accelerated 3D neural connections rendered directly in the browser",
      "Zero external runtime dependencies for instant loading",
      "Live interactive demo deployed at synapselab.devs.li"
    ],
    stack: ["HTML5 / 3D", "Python", "Zero-Dep"],
    links: [
      { label: "Live site", href: "https://synapselab.devs.li/", primary: true },
      { label: "GitHub repo", href: "https://github.com/PurohitBhagyesh/synapselab", primary: false }
    ]
  },
  animesenpai: {
    category: "03 · Web app",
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
    category: "04 · Python & AI",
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
    category: "05 · Web toolkit",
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
    category: "06 · macOS / Swift",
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
   6. Copy Portfolio URL & Demo Contact Form Validation
   ========================================================= */
const copyUrlBtn = document.getElementById("copy-site-url");
const copyBadge = document.getElementById("copy-badge");

copyUrlBtn?.addEventListener("click", async () => {
  const url = "https://purohitbhagyesh.devs.li";
  try {
    await navigator.clipboard.writeText(url);
    if (copyBadge) {
      copyBadge.textContent = "Copied";
      setTimeout(() => {
        copyBadge.textContent = "Copy";
      }, 2200);
    }
  } catch {
    if (copyBadge) copyBadge.textContent = url;
  }
});

const contactForm = document.getElementById("demo-contact-form");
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

    if (formStatus) {
      formStatus.hidden = false;
      formStatus.textContent = `Demo preview for ${senderName}. No message was transmitted because this preview has no backend yet—reach out via Email, WhatsApp, LinkedIn, Instagram, or GitHub.`;
    }
    contactForm.reset();
    for (const field of fields) {
      field.input.setAttribute("aria-invalid", "false");
      field.error.textContent = "";
    }
  });
}
