// quiz-progress.js — HeroQuizzes
// يتولى تسجيل إتمام الدرس وحفظ الدرجة وآخر درس مفتوح للطالب النشط

(function () {
  if (window.__hqProgressLoaded) return;
  window.__hqProgressLoaded = true;

  const STORAGE_PROFILES_KEY = "heroquizzes_profiles_v1";
  const STORAGE_ACTIVE_KEY = "heroquizzes_active_student_v1";

  function inferStageFromPath() {
    const p = (window.location.pathname || "").toLowerCase();
    if (p.includes("prep3")) return "prep3";
    if (p.includes("grade5")) return "grade5";
    return "primary";
  }

  function loadProfiles() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_KEY) || "null");
      if (raw && typeof raw === "object" && Object.keys(raw).length > 0) {
        return raw;
      }
    } catch (_) {}
    return {
      "طالب افتراضي": { done: [], last: null, stage: inferStageFromPath(), scores: {} }
    };
  }

  function saveProfiles(profiles, activeStudent) {
    try {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
      if (activeStudent) {
        localStorage.setItem(STORAGE_ACTIVE_KEY, activeStudent);
      }
    } catch (_) {}
  }

  function getActiveStudent(profiles) {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = (params.get("student") || "").trim();
    const fromStorage = (localStorage.getItem(STORAGE_ACTIVE_KEY) || "").trim();
    const chosen = fromQuery || fromStorage || Object.keys(profiles)[0] || "طالب افتراضي";

    if (!profiles[chosen]) {
      profiles[chosen] = { done: [], last: null, stage: inferStageFromPath(), scores: {} };
    }
    if (!Array.isArray(profiles[chosen].done)) {
      profiles[chosen].done = [];
    }
    if (!profiles[chosen].scores || typeof profiles[chosen].scores !== "object") {
      profiles[chosen].scores = {};
    }
    return chosen;
  }

  function normalizePath(p) {
    return decodeURIComponent(p || "").replace(/\\/g, "/").replace(/\/+$/, "");
  }

  function resolveLessonMeta(explicitId) {
    const params = new URLSearchParams(window.location.search);
    const queryId = (explicitId || params.get("lessonId") || "").trim();
    const currentPath = normalizePath(window.location.pathname);

    let matched = null;
    if (Array.isArray(window.LESSONS)) {
      if (queryId) {
        matched = window.LESSONS.find((item) => item.id === queryId) || null;
      }
      if (!matched && currentPath) {
        matched =
          window.LESSONS.find((item) => {
            if (!item.path) return false;
            const cleanItem = normalizePath(item.path).replace(/^\/+/, "");
            return currentPath.endsWith("/" + cleanItem) || currentPath === "/" + cleanItem;
          }) || null;
      }
    }

    const lessonId = queryId || (matched && matched.id) || currentPath || document.title || "unknown-lesson";
    const title = (matched && matched.title) || document.title || lessonId;
    const subjectLabel = (matched && matched.subjectLabel) || "";

    return {
      id: lessonId,
      title,
      subjectLabel,
      path: window.location.href
    };
  }

  function markCompleted(options = {}) {
    const profiles = loadProfiles();
    const studentName = getActiveStudent(profiles);
    const profile = profiles[studentName];
    const meta = resolveLessonMeta(options.lessonId);

    const doneSet = new Set(profile.done || []);
    doneSet.add(meta.id);
    profile.done = [...doneSet];

    profile.last = {
      id: meta.id,
      title: meta.title,
      subjectLabel: meta.subjectLabel,
      path: meta.path
    };

    if (typeof options.score === "number" && !Number.isNaN(options.score)) {
      const total = typeof options.total === "number" && !Number.isNaN(options.total) ? options.total : undefined;
      const percent = total && total > 0 ? Math.round((options.score / total) * 100) : undefined;
      const prev = profile.scores[meta.id];
      const prevBest = prev && typeof prev.bestScore === "number" ? prev.bestScore : -Infinity;
      const bestScore = Math.max(prevBest, options.score);

      profile.scores[meta.id] = {
        score: options.score,
        bestScore,
        total,
        percent,
        attempts: ((prev && prev.attempts) || 0) + 1,
        updatedAt: new Date().toISOString()
      };
    }

    saveProfiles(profiles, studentName);
    return { student: studentName, lessonId: meta.id, done: profile.done };
  }

  function recordOpened() {
    const profiles = loadProfiles();
    const studentName = getActiveStudent(profiles);
    const profile = profiles[studentName];
    const meta = resolveLessonMeta();

    const nextLast = {
      id: meta.id,
      title: meta.title,
      subjectLabel: meta.subjectLabel,
      path: meta.path
    };

    const sameLast =
      profile.last &&
      profile.last.id === nextLast.id &&
      profile.last.path === nextLast.path &&
      profile.last.title === nextLast.title;

    if (!sameLast) {
      profile.last = nextLast;
      saveProfiles(profiles, studentName);
    }
  }

  window.addEventListener("DOMContentLoaded", recordOpened);

  window.HeroQuizProgress = {
    markCompleted,
    recordOpened,
    resolveLessonMeta
  };
})();
