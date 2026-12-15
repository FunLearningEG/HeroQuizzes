// quiz-progress.js — HeroQuizzes
// يتولى تسجيل إتمام الدرس وحفظ الدرجة وآخر درس مفتوح للطالب النشط

(function () {
  const STORAGE_PROFILES_KEY = "heroquizzes_profiles_v1";
  const STORAGE_ACTIVE_KEY = "heroquizzes_active_student_v1";

  function loadProfiles() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_KEY) || "null");
      if (raw && typeof raw === "object" && Object.keys(raw).length > 0) {
        return raw;
      }
    } catch (_) {}
    return {
      "طالب افتراضي": { done: [], last: null, stage: "primary", scores: {} }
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
      profiles[chosen] = { done: [], last: null, stage: "primary", scores: {} };
    }
    if (!Array.isArray(profiles[chosen].done)) {
      profiles[chosen].done = [];
    }
    if (!profiles[chosen].scores || typeof profiles[chosen].scores !== "object") {
      profiles[chosen].scores = {};
    }
    return chosen;
  }

  function resolveLessonMeta(explicitId) {
    const params = new URLSearchParams(window.location.search);
    const queryId = (explicitId || params.get("lessonId") || "").trim();
    const currentPath = decodeURIComponent(window.location.pathname || "").replace(/\\/g, "/");

    let matched = null;
    if (Array.isArray(window.LESSONS)) {
      if (queryId) {
        matched = window.LESSONS.find((item) => item.id === queryId) || null;
      }
      if (!matched && currentPath) {
        matched =
          window.LESSONS.find((item) => item.path && currentPath.endsWith("/" + item.path.replace(/^\/+/, ""))) ||
          null;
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
      profile.scores[meta.id] = {
        score: options.score,
        total,
        percent: total && total > 0 ? Math.round((options.score / total) * 100) : undefined,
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

    profile.last = {
      id: meta.id,
      title: meta.title,
      subjectLabel: meta.subjectLabel,
      path: meta.path
    };

    saveProfiles(profiles, studentName);
  }

  window.addEventListener("DOMContentLoaded", recordOpened);

  window.HeroQuizProgress = {
    markCompleted,
    recordOpened,
    resolveLessonMeta
  };
})();
