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
          : "/HeroQuizzes/assets/";
      })();

  if (!document.getElementById("hq-unified-theme-css")) {
    const link = document.createElement("link");
    link.id = "hq-unified-theme-css";
    link.rel = "stylesheet";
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
      const fixedSrc = typeof audioSrc === "string" ? resolveSoundUrl(audioSrc) : audioSrc;
      return fixedSrc !== undefined ? new NativeAudio(fixedSrc) : new NativeAudio();
    };
    PatchedAudio.prototype = NativeAudio.prototype;
    PatchedAudio.__hqPatched = true;
    window.Audio = PatchedAudio;
  }
})();
