// HeroQuizzes Unified Quiz Theme Loader, DOM Normalizer & Shared Audio Path Resolver
(function () {
  if (window.__hqThemeLoaded) return;
  window.__hqThemeLoaded = true;

  const scriptEl = document.currentScript;
  const src = scriptEl && scriptEl.src ? scriptEl.src : "";
  const assetsBase = src
    ? src.replace(/quiz-theme\.js(\?.*)?$/, "")
    : (() => {
        const parts = window.location.pathname.split("/").filter(Boolean);
        const repoIdx = parts.indexOf("HeroQuizzes");
        return repoIdx !== -1
          ? "/" + parts.slice(0, repoIdx + 1).join("/") + "/assets/"
          : "/HeroQuizzes/assets/";
      })();

  const hasThemeLink =
    document.getElementById("hq-unified-theme-css") ||
    document.querySelector('link[data-hq-theme="1"], link[href*="quiz-theme.css"]');

  if (!hasThemeLink && document.head) {
    const link = document.createElement("link");
    link.id = "hq-unified-theme-css";
    link.rel = "stylesheet";
    link.dataset.hqTheme = "1";
    link.href = assetsBase + "quiz-theme.css";
    document.head.appendChild(link);
  }

  function resolveSoundUrl(input) {
    if (typeof input !== "string" || !input) return input;
    const match = input.match(/(?:^|\/)(correct|wrong)\.mp3(?:\?.*)?$/i);
    if (!match) return input;
    return assetsBase + match[1].toLowerCase() + ".mp3";
  }

  const NativeAudio = window.Audio;

  window.hqSoundUrl = function (name) {
    const clean = String(name || "").replace(/\.mp3$/i, "").toLowerCase();
    return assetsBase + clean + ".mp3";
  };

  window.hqPlaySound = function (name) {
    if (!NativeAudio) return;
    const audio = new NativeAudio(window.hqSoundUrl(name));
    audio.preload = "auto";
    audio.play().catch(() => {});
  };

  if (NativeAudio && !NativeAudio.__hqPatched) {
    const PatchedAudio = function (audioSrc) {
      if (!new.target) {
        return NativeAudio.apply(this, arguments);
      }
      const fixedSrc = typeof audioSrc === "string" ? resolveSoundUrl(audioSrc) : audioSrc;
      const instance = fixedSrc !== undefined ? new NativeAudio(fixedSrc) : new NativeAudio();

      const srcDesc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src");
      if (srcDesc && srcDesc.set) {
        Object.defineProperty(instance, "src", {
          configurable: true,
          enumerable: true,
          get: () => srcDesc.get.call(instance),
          set: (val) => srcDesc.set.call(instance, resolveSoundUrl(val)),
        });
      }
      return instance;
    };
    PatchedAudio.prototype = NativeAudio.prototype;
    PatchedAudio.__hqPatched = true;
    window.Audio = PatchedAudio;
  }

  const FEEDBACK_SELECTORS = ".feedback, .feedback-msg, .explanation, #feedback";
  const OPTION_CONTAINERS =
    ".options-list, .options-grid, .options, .choices, .answers, #options";

  function isEffectivelyEmpty(el) {
    if (!el) return true;
    const text = (el.textContent || "").replace(/\u00a0/g, "").trim();
    if (text.length > 0) return false;
    return !el.querySelector("img, svg, audio, video, iframe, button, input");
  }

  function normalizeQuizDOM() {
    document.querySelectorAll(FEEDBACK_SELECTORS).forEach((el) => {
      const empty = isEffectivelyEmpty(el);
      el.classList.toggle("is-empty", empty);
      if (empty) {
        el.setAttribute("hidden", "");
      } else if (!el.dataset.hqUserHidden) {
        el.removeAttribute("hidden");
      }
    });

    document.querySelectorAll(OPTION_CONTAINERS).forEach((container) => {
      Array.from(container.children).forEach((child) => {
        if (child.matches("button, [role='radio'], label, .option-btn, .option-item, .choice-btn")) {
          child.classList.add("hq-opt");
        }
      });
    });
  }

  let scheduled = false;
  function scheduleNormalize() {
    if (scheduled) return;
    scheduled = true;
    const run = () => {
      scheduled = false;
      normalizeQuizDOM();
    };
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(run);
    } else {
      setTimeout(run, 16);
    }
  }

  window.hqNormalizeQuizDOM = normalizeQuizDOM;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", normalizeQuizDOM, { once: true });
  } else {
    normalizeQuizDOM();
  }

  if (window.MutationObserver && document.documentElement) {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "childList" || m.type === "characterData") {
          scheduleNormalize();
          break;
        }
      }
    });

    const startObserving = () => {
      if (!document.body) return;
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    };

    if (document.body) {
      startObserving();
    } else {
      document.addEventListener("DOMContentLoaded", startObserving, { once: true });
    }
  }
})();
