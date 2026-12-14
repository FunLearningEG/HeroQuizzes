// quiz-progress.js — تسجيل إنجاز الاختبارات في حساب الطالب النشط
(function () {
  const STORAGE_PROFILES_KEY = "heroquizzes_profiles_v1";
  const STORAGE_ACTIVE_KEY = "heroquizzes_active_student_v1";

  function getLessonIdFromQuery() {
    const params = new URLSearchParams(window.location.search);
    return (params.get("lessonId") || "").trim();
  }

  function loadProfiles() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_KEY) || "null");
      return raw && typeof raw === "object" ? raw : null;
    } catch {
      return null;
    }
  }

  window.HeroQuizProgress = {
    markCompleted(options = {}) {
      const lessonId = String(options.lessonId || getLessonIdFromQuery()).trim();
      if (!lessonId) return false;

      const profiles = loadProfiles();
      const activeStudent = localStorage.getItem(STORAGE_ACTIVE_KEY);
      if (!profiles || !activeStudent || !profiles[activeStudent]) return false;

      const profile = profiles[activeStudent];
      const doneSet = new Set(Array.isArray(profile.done) ? profile.done : []);
      doneSet.add(lessonId);
      profile.done = [...doneSet];

      if (typeof options.score === "number") {
        profile.scores = profile.scores && typeof profile.scores === "object" ? profile.scores : {};
        profile.scores[lessonId] = {
          score: options.score,
          total: options.total ?? null,
          updatedAt: new Date().toISOString()
        };
      }

      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
      return true;
    }
  };
})();
