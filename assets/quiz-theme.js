// quiz-theme.js — HeroQuizzes (Testat Theme Helper & Sound Feedback)
(function () {
  const BASE = (function () {
    const scripts = document.getElementsByTagName("script");
    for (let i = 0; i < scripts.length; i++) {
      const src = scripts[i].getAttribute("src") || "";
      if (src.includes("quiz-theme.js")) {
        return src.replace(/quiz-theme\.js.*$/, "");
      }
    }
    return "../assets/";
  })();

  // Optional audio feedback helper (reuses existing correct.mp3 / wrong.mp3)
  window.hqPlaySound = function (type) {
    try {
      const file = type === "correct" ? "correct.mp3" : "wrong.mp3";
      const audio = new Audio(BASE + file);
      audio.volume = 0.55;
      audio.play().catch(() => {});
    } catch (_) {}
  };

  // Highlight selectable stage / grade / subject cards with Testat active state
  function initSelectableCards() {
    const selectors = ".stage-card, .grade-card, .subject-card, [data-hq-selectable]";
    const cards = document.querySelectorAll(selectors);
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const group = card.parentElement;
        if (group) {
          group.querySelectorAll(selectors).forEach((el) => {
            el.classList.remove("is-selected", "selected", "active");
          });
        }
        card.classList.add("is-selected");
      });
    });
  }

  // Add floating orange scroll-to-top button
  function initScrollTop() {
    if (document.querySelector(".hq-scroll-top")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hq-scroll-top";
    btn.setAttribute("aria-label", "العودة للأعلى");
    btn.textContent = "↑";
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(btn);

    window.addEventListener(
      "scroll",
      () => {
        btn.classList.toggle("is-visible", window.scrollY > 220);
      },
      { passive: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initSelectableCards();
      initScrollTop();
    });
  } else {
    initSelectableCards();
    initScrollTop();
  }
})();
