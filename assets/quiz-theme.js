// HeroQuizzes Unified Quiz Theme Loader
(function () {
  if (document.getElementById("hq-unified-theme-css")) return;
  const scriptEl = document.currentScript;
  const src = scriptEl ? scriptEl.src : "";
  const cssUrl = src ? src.replace(/quiz-theme\.js(\?.*)?$/, "quiz-theme.css") : "assets/quiz-theme.css";

  const link = document.createElement("link");
  link.id = "hq-unified-theme-css";
  link.rel = "stylesheet";
  link.href = cssUrl;
  document.head.appendChild(link);
})();
