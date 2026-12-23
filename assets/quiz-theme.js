// HeroQuizzes Unified Quiz Theme Loader + Shared Audio Path Resolver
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
          : "assets/";
      })();

  // 1) Inject unified CSS once
  if (!document.getElementById("hq-unified-theme-css")) {
    const link = document.createElement("link");
    link.id = "hq-unified-theme-css";
    link.rel = "stylesheet";
    link.href = assetsBase + "quiz-theme.css";
    document.head.appendChild(link);
  }

  // 2) Centralized audio resolver & player
  const soundCache = Object.create(null);

  function resolveSoundUrl(input) {
    if (typeof input !== "string") return input;
    const match = input.match(/(?:^|\/)(correct|wrong)\.mp3(?:\?.*)?$/i);
    if (!match) return input;
    return assetsBase + match[1].toLowerCase() + ".mp3";
  }

  window.hqSoundUrl = function (name) {
    const clean = String(name || "").replace(/\.mp3$/i, "").toLowerCase();
    return assetsBase + clean + ".mp3";
  };

  window.hqPlaySound = function (name) {
    const url = window.hqSoundUrl(name);
    let audio = soundCache[url];
    if (!audio) {
      audio = new Audio(url);
      audio.preload = "auto";
      soundCache[url] = audio;
    } else {
      audio.currentTime = 0;
    }
    audio.play().catch(() => {});
  };

  // 3) Intercept legacy new Audio("correct.mp3" / "wrong.mp3") calls
  const OriginalAudio = window.Audio;
  if (OriginalAudio && !OriginalAudio.__hqPatched) {
    const PatchedAudio = function (audioSrc) {
      const fixedSrc = resolveSoundUrl(audioSrc);
      if (typeof fixedSrc === "string" && fixedSrc !== audioSrc) {
        if (!soundCache[fixedSrc]) {
          soundCache[fixedSrc] = new OriginalAudio(fixedSrc);
        }
        return soundCache[fixedSrc];
      }
      return new OriginalAudio(audioSrc);
    };
    PatchedAudio.prototype = OriginalAudio.prototype;
    PatchedAudio.__hqPatched = true;
    window.Audio = PatchedAudio;
  }
})();
