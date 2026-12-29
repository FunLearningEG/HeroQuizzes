/* quiz-theme.js — HeroQuizzes Unified Theme Loader, Card Splitter & Inline Guard */
(function () {
  "use strict";

  const ACCENT_GRADIENT = "linear-gradient(90deg, #ff6a00 0%, #ff8533 100%)";
  const SURFACE_GRADIENT = "linear-gradient(180deg, #2f2c32 0%, #1e1c20 100%)";
  const BADGE_BG = "rgba(255, 106, 0, 0.16)";
  const BADGE_BORDER = "rgba(255, 106, 0, 0.42)";
  const BORDER_SOFT = "rgba(255, 255, 255, 0.12)";
  const TEXT_MAIN = "#f5f5f7";

  function getAssetsBasePath() {
    const script =
      document.currentScript ||
      document.querySelector('script[src*="quiz-theme.js"]');

    if (script && script.src) {
      try {
        const url = new URL(script.src, window.location.href);
        const path = url.pathname;
        const idx = path.lastIndexOf("/assets/");
        if (idx !== -1) {
          return path.slice(0, idx + "/assets/".length);
        }
      } catch (_) {}
    }

    const parts = window.location.pathname.split("/").filter(Boolean);
    const depth = Math.max(0, parts.length - 1);
    return depth === 0 ? "assets/" : "../".repeat(depth) + "assets/";
  }

  function ensureCairoFont() {
    if (document.querySelector('link[href*="fonts.googleapis.com"][href*="Cairo"]')) {
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap";
    document.head.appendChild(link);
  }

  function ensureThemeStylesheet() {
    const base = getAssetsBasePath();
    const href = `${base}quiz-theme.css`;
    const existing = document.querySelector('link[data-hq-theme="1"], link[href*="quiz-theme.css"]');

    if (existing) {
      if (!existing.getAttribute("href")) {
        existing.setAttribute("href", href);
      }
      return;
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.setAttribute("data-hq-theme", "1");
    document.head.appendChild(link);
  }

  function cleanupStrayCommentMarkers(root = document.body) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const toClear = [];
    let node;
    while ((node = walker.nextNode())) {
      const t = (node.nodeValue || "").trim();
      if (t && /^(<--\s*)+$/.test(t)) {
        toClear.push(node);
      }
    }
    toClear.forEach((n) => {
      n.nodeValue = "";
    });
  }

  function isLegacyColor(val = "") {
    const v = String(val).toLowerCase().replace(/\s+/g, "");
    if (!v) return false;

    const hexHits = [
      "6366f1", "4f46e5", "4338ca", "3730a3",
      "8b5cf6", "7c3aed", "6d28d9", "5b21b6",
      "0ea5e9", "0284c7", "0369a1", "3b82f6", "2563eb",
      "1e293b", "0f172a", "1e1b4b", "312e81",
      "0a1929", "0b1d2e", "112240", "064e3b", "10b981", "22c55e"
    ];
    if (hexHits.some((h) => v.includes(h))) return true;

    return /rgba?\(\s*(15|30|37|49|55|59|67|79|99|109|124|139|10|11|17|6|16|34)\s*,\s*(23|41|48|58|65|99|102|130|106|92|58|92|25|29|34|78|185|197)\s*,/.test(
      v
    );
  }

  function isFeedbackElement(el) {
    return (
      el.matches(".correct, .wrong, .incorrect, .is-correct, .is-wrong") ||
      Boolean(el.closest(".correct, .wrong, .incorrect, .is-correct, .is-wrong"))
    );
  }

  function isThinDivider(el) {
    const rect = el.getBoundingClientRect();
    const h = parseFloat(el.style.height || "") || rect.height || 0;
    return h > 0 && h <= 4 && rect.width > 120;
  }

  /**
   * Splits multi-question Islamic quiz sections into individual Arabic-style cards
   * while preserving radio/checkbox inputs, names, and event listeners.
   */
  function splitIslamicSectionsIntoCards() {
    if (!document.body) return;
    if (document.querySelector(".question-card")) return;

    const candidates = Array.from(
      document.querySelectorAll(".section, .exam-section, .card-box, .quiz-container")
    ).filter((el) => {
      if (el.dataset.hqSplitDone === "1") return false;
      if (el.closest(".hq-q-card")) return false;
      const radios = el.querySelectorAll('input[type="radio"], input[type="checkbox"]');
      return radios.length >= 4;
    });

    candidates.forEach((section) => {
      const children = Array.from(section.children);
      if (children.length < 3) return;

      // Identify question stems (numbered headings/paragraphs/divs)
      const stemIndices = [];
      children.forEach((child, idx) => {
        const text = (child.textContent || "").trim();
        const hasInput = Boolean(child.querySelector('input[type="radio"], input[type="checkbox"]'));
        const isNumberedStem =
          !hasInput &&
          (/^(\d+[\.\-\)\:]|س\s*\d+|السؤال\s*\d+)/.test(text) ||
            (child.matches("h3, h4, p, .q-title, .question-title") && text.length > 8 && text.length < 320));
        if (isNumberedStem) {
          stemIndices.push(idx);
        }
      });

      if (stemIndices.length < 2) return;

      const frag = document.createDocumentFragment();
      let sectionHeading = null;
      const firstStem = stemIndices[0];
      if (firstStem > 0) {
        const lead = children.slice(0, firstStem);
        const leadText = lead.map((n) => (n.textContent || "").trim()).join(" ");
        if (leadText && !lead[0].querySelector('input[type="radio"]')) {
          sectionHeading = document.createElement("div");
          sectionHeading.className = "hq-q-card";
          sectionHeading.style.marginBottom = "14px";
          lead.forEach((n) => sectionHeading.appendChild(n));
          frag.appendChild(sectionHeading);
        }
      }

      for (let i = 0; i < stemIndices.length; i++) {
        const start = stemIndices[i];
        const end = i + 1 < stemIndices.length ? stemIndices[i + 1] : children.length;
        const slice = children.slice(start, end);
        if (!slice.length) continue;

        const card = document.createElement("div");
        card.className = "hq-q-card question-card";
        card.style.marginBottom = "14px";
        card.style.padding = "18px 20px";

        const optWrap = document.createElement("div");
        optWrap.className = "hq-q-options";

        slice.forEach((node, idx) => {
          if (idx === 0) {
            card.appendChild(node);
          } else if (
            node.matches("label") ||
            node.querySelector('input[type="radio"], input[type="checkbox"]')
          ) {
            optWrap.appendChild(node);
          } else {
            card.appendChild(node);
          }
        });

        if (optWrap.children.length > 0) {
          card.appendChild(optWrap);
        }
        frag.appendChild(card);
      }

      section.innerHTML = "";
      section.classList.add("hq-split-host");
      section.dataset.hqSplitDone = "1";
      section.appendChild(frag);
    });
  }

  function neutralizeInlineStyles(root = document) {
    if (!root || typeof root.querySelectorAll !== "function") return;

    const targets = [];
    if (root instanceof HTMLElement && root.hasAttribute("style")) {
      targets.push(root);
    }
    root.querySelectorAll("[style]").forEach((el) => targets.push(el));

    targets.forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      if (el.dataset.hqStyled === "1") return;
      if (el.closest("[data-hq-keep-inline]")) return;
      if (isFeedbackElement(el)) return;

      const rawStyle = el.getAttribute("style") || "";
      if (!rawStyle.trim()) return;

      const bg = el.style.background || el.style.backgroundColor || "";
      const border = el.style.borderColor || el.style.border || el.style.borderBottom || "";
      const color = el.style.color || "";

      let changed = false;

      if (isLegacyColor(bg) || isLegacyColor(rawStyle)) {
        if (!el.dataset.hqOrigStyle) {
          el.dataset.hqOrigStyle = rawStyle;
        }

        if (el.matches(".progress-fill, .quiz-progress-fill, [class*='progress'] > div")) {
          el.style.setProperty("background", ACCENT_GRADIENT, "important");
          changed = true;
        } else if (isThinDivider(el)) {
          el.style.setProperty("background", "rgba(255, 255, 255, 0.10)", "important");
          el.style.setProperty("height", "1px", "important");
          changed = true;
        } else if (
          el.matches("[class*='badge'], [class*='tag'], [class*='pill'], .breadcrumb")
        ) {
          el.style.setProperty("background", BADGE_BG, "important");
          el.style.setProperty("border-color", BADGE_BORDER, "important");
          changed = true;
        } else if (isLegacyColor(bg)) {
          el.style.setProperty("background", SURFACE_GRADIENT, "important");
          changed = true;
        }
      }

      if (isLegacyColor(border)) {
        if (el.style.borderBottom && isLegacyColor(el.style.borderBottom)) {
          el.style.setProperty("border-bottom-color", BORDER_SOFT, "important");
        } else {
          el.style.setProperty("border-color", BORDER_SOFT, "important");
        }
        changed = true;
      }

      if (isLegacyColor(color)) {
        el.style.setProperty("color", TEXT_MAIN, "important");
        changed = true;
      }

      if (changed) {
        el.dataset.hqStyled = "1";
      }
    });
  }

  function ensureScrollTopButton() {
    if (document.querySelector(".hq-scroll-top")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hq-scroll-top";
    btn.setAttribute("aria-label", "العودة إلى الأعلى");
    btn.title = "العودة إلى الأعلى";
    btn.textContent = "↑";

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const toggleVisibility = () => {
      btn.classList.toggle("is-visible", window.scrollY > 280);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    document.body.appendChild(btn);
    toggleVisibility();
  }

  function startObserver() {
    if (!document.body || typeof MutationObserver === "undefined") return;

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.attributeName === "style") {
          const target = m.target;
          if (target instanceof HTMLElement && target.dataset.hqStyled !== "1") {
            neutralizeInlineStyles(target);
          }
        } else if (m.type === "childList" && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (node instanceof HTMLElement) {
              cleanupStrayCommentMarkers(node);
              neutralizeInlineStyles(node);
            }
          });
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"]
    });
  }

  function init() {
    ensureCairoFont();
    ensureThemeStylesheet();
    cleanupStrayCommentMarkers(document.body);
    splitIslamicSectionsIntoCards();
    neutralizeInlineStyles(document);
    ensureScrollTopButton();
    startObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
