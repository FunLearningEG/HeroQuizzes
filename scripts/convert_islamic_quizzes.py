import argparse
import json
import re
from pathlib import Path

UNIT_NAMES = {
    "U1": "الوحدة الأولى",
    "U2": "الوحدة الثانية",
    "U3": "الوحدة الثالثة",
    "U4": "الوحدة الرابعة",
    "U5": "الوحدة الخامسة",
}

TEMPLATE = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title} — HeroQuizzes</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../assets/quiz-theme.css" />
  <style>
    :root {{
      --bg-page: #262428;
      --bg-surface: #1e1c20;
      --bg-surface-2: #2f2c32;
      --bg-option: #2a272d;
      --bg-option-hover: #36323a;
      --border-card: rgba(255, 255, 255, 0.08);
      --border-option: rgba(255, 255, 255, 0.14);
      --text-primary: #f5f5f7;
      --text-secondary: #a19fa6;
      --accent: #ff6a00;
      --accent-bright: #ff8533;
      --accent-soft: rgba(255, 106, 0, 0.16);
      --ok-bg: rgba(16, 185, 129, 0.16);
      --ok-border: rgba(52, 211, 153, 0.85);
      --ok-text: #a7f3d0;
      --err-bg: rgba(239, 68, 68, 0.16);
      --err-border: rgba(248, 113, 113, 0.85);
      --err-text: #fecaca;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: "Cairo", "Segoe UI", Tahoma, sans-serif;
      background: var(--bg-page);
      color: var(--text-primary);
      line-height: 1.75;
    }}
    .wrap {{ max-width: 900px; margin: 24px auto; padding: 0 16px 56px; }}
    .topbar-row {{ display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 10px; margin-bottom: 16px; }}
    .back-btn {{
      display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px;
      background: linear-gradient(180deg, var(--bg-surface-2) 0%, var(--bg-surface) 100%);
      border: 1px solid var(--border-card); color: var(--text-primary); font-size: 0.9rem; font-weight: 700; text-decoration: none;
    }}
    .back-btn:hover {{ border-color: rgba(255, 106, 0, 0.72); color: var(--accent-bright); }}
    .quiz-header, .question-card, .summary-card {{
      background: linear-gradient(180deg, var(--bg-surface-2) 0%, var(--bg-surface) 100%);
      border: 1px solid var(--border-card); border-radius: 20px; padding: 22px 24px; margin-bottom: 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
    }}
    .unit-badge {{
      display: inline-block; background: var(--accent-soft); border: 1px solid rgba(255, 106, 0, 0.42);
      color: var(--accent-bright); font-weight: 800; padding: 4px 14px; border-radius: 999px; font-size: 0.85rem; margin-bottom: 10px;
    }}
    h1 {{ margin: 0 0 16px; font-size: 1.55rem; font-weight: 800; }}
    .subtitle {{ color: var(--text-secondary); font-size: 0.95rem; margin: 0 0 16px; }}
    .meta-row {{ display: flex; justify-content: space-between; align-items: center; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px; }}
    .progress-track {{ width: 100%; height: 10px; border-radius: 999px; background: #141316; overflow: hidden; }}
    .progress-fill {{ height: 100%; width: 0%; border-radius: 999px; background: linear-gradient(90deg, var(--accent) 0%, var(--accent-bright) 100%); transition: width 0.25s ease; }}
    .q-top {{ display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }}
    .question-type-tag {{
      display: inline-block; padding: 5px 14px; border-radius: 999px;
      background: var(--accent-soft); border: 1px solid rgba(255, 106, 0, 0.42); color: var(--accent-bright); font-size: 0.85rem; font-weight: 800;
    }}
    .q-title {{ font-size: 1.2rem; font-weight: 800; margin-bottom: 16px; }}
    .opts {{ display: flex; flex-direction: column; gap: 10px; }}
    .opt-label {{
      display: flex; align-items: center; gap: 12px; padding: 13px 16px; border-radius: 14px;
      background: var(--bg-option); border: 1px solid var(--border-option); cursor: pointer; font-weight: 600;
      transition: background 0.15s ease, border-color 0.15s ease;
    }}
    .opt-label:hover:not(.is-locked) {{ background: var(--bg-option-hover); border-color: rgba(255, 106, 0, 0.72); }}
    .opt-label.is-locked {{ cursor: default; opacity: 0.92; }}
    .opt-label.is-selected {{ background: var(--accent-soft); border-color: var(--accent); }}
    .opt-label.is-correct {{ background: var(--ok-bg); border-color: var(--ok-border); color: var(--ok-text); opacity: 1; }}
    .opt-label.is-wrong {{ background: var(--err-bg); border-color: var(--err-border); color: var(--err-text); opacity: 1; }}
    .opt-label input[type="radio"] {{ accent-color: var(--accent); transform: scale(1.15); }}
    input[type="text"], textarea {{
      width: 100%; padding: 13px 15px; border-radius: 14px; border: 1px solid var(--border-option);
      background: #18161a; color: var(--text-primary); font-family: inherit; font-size: 1rem;
    }}
    input[type="text"]:focus, textarea:focus {{ outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18); }}
    .feedback {{ margin-top: 14px; padding: 12px 15px; border-radius: 12px; font-size: 0.95rem; font-weight: 700; }}
    .feedback.hidden {{ display: none; }}
    .feedback.ok {{ background: var(--ok-bg); border: 1px solid var(--ok-border); color: var(--ok-text); }}
    .feedback.err {{ background: var(--err-bg); border: 1px solid var(--err-border); color: var(--err-text); }}
    .feedback.model {{ background: rgba(255, 106, 0, 0.12); border: 1px solid rgba(255, 106, 0, 0.45); color: #ffd8bd; }}
    .guard-note {{ margin-top: 10px; font-size: 0.9rem; font-weight: 700; color: var(--err-text); min-height: 22px; }}
    .nav-actions {{ display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; margin-top: 14px; }}
    .btn-group {{ display: flex; flex-wrap: wrap; gap: 10px; }}
    button {{ font-family: inherit; border: none; border-radius: 12px; padding: 11px 20px; font-size: 0.98rem; font-weight: 800; cursor: pointer; }}
    button:disabled {{ opacity: 0.45; cursor: not-allowed; }}
    .btn-primary {{ background: linear-gradient(135deg, var(--accent) 0%, var(--accent-bright) 100%); color: #fff; box-shadow: 0 10px 26px rgba(255, 106, 0, 0.32); }}
    .btn-secondary {{ background: var(--bg-option); color: var(--text-primary); border: 1px solid var(--border-option); }}
    .btn-secondary:hover:not(:disabled) {{ border-color: rgba(255, 106, 0, 0.72); }}
    .summary-card.hidden {{ display: none; }}
    .score-box {{ font-size: 1.2rem; font-weight: 800; color: var(--accent-bright); margin-bottom: 12px; }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="topbar-row">
      <a class="back-btn" href="../../index.html">← العودة إلى منصة الاختبارات التفاعلية</a>
    </div>
    <div class="quiz-header">
      <span class="unit-badge">{badge_text}</span>
      <h1>{title}</h1>
      <div class="meta-row">
        <span id="q-counter">السؤال 1 من 1</span>
        <span id="live-score">الدرجة التلقائية: 0 / 0</span>
      </div>
      <div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>
    </div>
    <div id="question-stage" class="question-card"></div>
    <div id="summary-card" class="summary-card hidden">
      <div id="score-box" class="score-box"></div>
      <p class="subtitle" style="margin-bottom:14px;">يمكنك مراجعة أي سؤال بالضغط على رقمه، أو إعادة الأسئلة المجاب عنها خطأ فقط.</p>
      <div id="review-list" class="btn-group"></div>
    </div>
  </div>
  <script src="../../assets/quiz-progress.js"></script>
  <script>
    const QUIZ = {quiz_json};
    const QUESTIONS = [
      ...(QUIZ.mcq || []).map((item, idx) => ({{ type: "mcq", index: idx, label: "اختيار من متعدد", ...item }})),
      ...(QUIZ.fill || []).map((item, idx) => ({{ type: "fill", index: idx, label: "أكمل الفراغ", ...item }})),
      ...(QUIZ.essay || []).map((item, idx) => ({{ type: "essay", index: idx, label: "سؤال مقالي", ...item }}))
    ];
    const state = {{ current: 0, mcqAnswers: {{}}, mcqOrder: {{}}, fillAnswers: {{}}, essayAnswers: {{}}, checked: {{}}, mcqLocked: {{}} }};
    function shuffleIndices(length) {{
      const arr = Array.from({{ length }}, (_, i) => i);
      for (let i = arr.length - 1; i > 0; i--) {{
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }}
      if (arr.length > 1 && arr.every((val, idx) => val === idx)) {{
        const shift = 1 + Math.floor(Math.random() * (arr.length - 1));
        return arr.map((_, idx) => (idx + shift) % arr.length);
      }}
      return arr;
    }}
    function initMcqOrder() {{
      state.mcqOrder = {{}};
      (QUIZ.mcq || []).forEach((m, idx) => {{ state.mcqOrder[idx] = shuffleIndices(m.opts.length); }});
    }}
    function normalize(s) {{ return (s || "").trim().replace(/[ًٌٍَُِّْ]/g, "").replace(/\\s+/g, " "); }}
    function isQuestionAnswered(q) {{
      if (q.type === "mcq") return state.mcqAnswers[q.index] !== undefined;
      if (q.type === "fill") return Boolean(normalize(state.fillAnswers[q.index] || ""));
      return Boolean(normalize(state.essayAnswers[q.index] || ""));
    }}
    function evaluateQuestion(q) {{
      if (q.type === "mcq") {{
        const chosen = state.mcqAnswers[q.index];
        if (chosen === undefined) return {{ state: "err", text: `لم تختر إجابة. الإجابة النموذجية: ${{q.opts[q.ans]}}`, ok: false }};
        if (chosen === q.ans) return {{ state: "ok", text: "إجابة صحيحة.", ok: true }};
        return {{ state: "err", text: `إجابة خاطئة. الإجابة النموذجية: ${{q.opts[q.ans]}}`, ok: false }};
      }}
      if (q.type === "fill") {{
        const val = normalize(state.fillAnswers[q.index] || "");
        if (!val) return {{ state: "err", text: `لم تكتب إجابة. الإجابة النموذجية: ${{q.ans}}`, ok: false }};
        if (val === normalize(q.ans)) return {{ state: "ok", text: "إجابة صحيحة.", ok: true }};
        return {{ state: "err", text: `إجابة خاطئة. الإجابة النموذجية: ${{q.ans}}`, ok: false }};
      }}
      const val = normalize(state.essayAnswers[q.index] || "");
      if (!val) return {{ state: "err", text: `لم تكتب إجابة. الإجابة النموذجية: ${{q.ans}}`, ok: false }};
      return {{ state: "model", text: `الإجابة النموذجية للمراجعة: ${{q.ans}}`, ok: null }};
    }}
    function computeAutoScore() {{
      const total = (QUIZ.mcq || []).length + (QUIZ.fill || []).length;
      let correct = 0;
      (QUIZ.mcq || []).forEach((m, i) => {{ if (state.mcqAnswers[i] === m.ans) correct++; }});
      (QUIZ.fill || []).forEach((f, i) => {{
        const val = normalize(state.fillAnswers[i] || "");
        if (val && val === normalize(f.ans)) correct++;
      }});
      return {{ correct, total, pct: total ? Math.round((correct / total) * 100) : 0 }};
    }}
    function countCompletedQuestions() {{
      return QUESTIONS.reduce((acc, q) => {{
        const key = `${{q.type}}_${{q.index}}`;
        if (q.type === "mcq") return acc + (state.mcqLocked[q.index] ? 1 : 0);
        if (q.type === "fill") return acc + (state.checked[key] ? 1 : 0);
        const hasEssay = Boolean(normalize(state.essayAnswers[q.index] || ""));
        return acc + (state.checked[key] || hasEssay ? 1 : 0);
      }}, 0);
    }}
    function updateHeader() {{
      const totalQ = QUESTIONS.length || 1;
      document.getElementById("q-counter").textContent = `السؤال ${{Math.min(state.current + 1, QUESTIONS.length)}} من ${{QUESTIONS.length}}`;
      const score = computeAutoScore();
      document.getElementById("live-score").textContent = `الدرجة التلقائية: ${{score.correct}} / ${{score.total}}`;
      const pct = Math.round((countCompletedQuestions() / totalQ) * 100);
      document.getElementById("progress-fill").style.width = `${{pct}}%`;
    }}
    function syncNextButtonState(q, stage) {{
      const nextBtn = stage.querySelector("#next-btn");
      const guardNote = stage.querySelector("#guard-note");
      const answered = isQuestionAnswered(q);
      if (nextBtn) nextBtn.disabled = !answered;
      if (guardNote) guardNote.textContent = answered ? "" : "يرجى الإجابة على السؤال أولًا لتفعيل زر التالي.";
    }}
    function syncMcqVisualState(q, stage) {{
      const key = `${{q.type}}_${{q.index}}`;
      const selected = state.mcqAnswers[q.index];
      const isChecked = Boolean(state.checked[key]);
      const isLocked = Boolean(state.mcqLocked[q.index]);
      stage.querySelectorAll(".opt-label").forEach((label) => {{
        const originalIdx = Number(label.dataset.optIdx);
        const radio = label.querySelector('input[type="radio"]');
        label.classList.remove("is-locked", "is-selected", "is-correct", "is-wrong");
        if (isLocked) {{ label.classList.add("is-locked"); if (radio) radio.disabled = true; }}
        if (selected === originalIdx) {{ label.classList.add("is-selected"); if (radio) radio.checked = true; }}
        if (isChecked) {{
          if (originalIdx === q.ans) label.classList.add("is-correct");
          else if (selected === originalIdx) label.classList.add("is-wrong");
        }}
      }});
      const fbEl = stage.querySelector("#question-feedback");
      if (fbEl) {{
        if (isChecked) {{
          const ev = evaluateQuestion(q);
          fbEl.className = `feedback ${{ev.state}}`;
          fbEl.textContent = ev.text;
        }} else {{ fbEl.className = "feedback hidden"; fbEl.textContent = ""; }}
      }}
    }}
    function goToNextQuestion() {{
      const q = QUESTIONS[state.current];
      if (!isQuestionAnswered(q)) {{ syncNextButtonState(q, document.getElementById("question-stage")); return; }}
      if (state.current < QUESTIONS.length - 1) {{ state.current++; renderCurrentQuestion(); updateHeader(); }}
    }}
    function renderCurrentQuestion() {{
      const q = QUESTIONS[state.current];
      if (!q) return;
      const key = `${{q.type}}_${{q.index}}`;
      const stage = document.getElementById("question-stage");
      const isChecked = Boolean(state.checked[key]);
      const isLocked = q.type === "mcq" && Boolean(state.mcqLocked[q.index]);
      let bodyHtml = "";
      if (q.type === "mcq") {{
        const order = state.mcqOrder[q.index] || q.opts.map((_, j) => j);
        const selected = state.mcqAnswers[q.index];
        bodyHtml = `<div class="opts">` + order.map((originalIdx) => {{
          const opt = q.opts[originalIdx];
          const checkedAttr = selected === originalIdx ? "checked" : "";
          const disabledAttr = isLocked ? "disabled" : "";
          let cls = "opt-label";
          if (isLocked) cls += " is-locked";
          if (selected === originalIdx) cls += " is-selected";
          if (isChecked) {{
            if (originalIdx === q.ans) cls += " is-correct";
            else if (selected === originalIdx) cls += " is-wrong";
          }}
          return `<label class="${{cls}}" data-opt-idx="${{originalIdx}}"><input type="radio" name="mcq_${{q.index}}" value="${{originalIdx}}" ${{checkedAttr}} ${{disabledAttr}} /><span>${{opt}}</span></label>`;
        }}).join("") + `</div>`;
      }} else if (q.type === "fill") {{
        const val = state.fillAnswers[q.index] || "";
        bodyHtml = `<input type="text" id="fill_input" value="${{val.replace(/"/g, "&quot;")}}" placeholder="اكتب الإجابة هنا..." />`;
      }} else {{
        const val = state.essayAnswers[q.index] || "";
        bodyHtml = `<textarea id="essay_input" rows="4" placeholder="اكتب إجابتك باختصار...">${{val}}</textarea>`;
      }}
      const ev = isChecked ? evaluateQuestion(q) : null;
      const fbHtml = `<div id="question-feedback" class="feedback ${{ev ? ev.state : "hidden"}}">${{ev ? ev.text : ""}}</div>`;
      const isLast = state.current === QUESTIONS.length - 1;
      stage.innerHTML = `
        <div class="q-top"><span class="question-type-tag">${{q.label}}</span><span style="color:var(--text-secondary);font-weight:700;">سؤال ${{state.current + 1}}</span></div>
        <div class="q-title">${{q.index + 1}}. ${{q.q}}</div>
        ${{bodyHtml}}${{fbHtml}}<div id="guard-note" class="guard-note"></div>
        <div class="nav-actions">
          <div class="btn-group">${{q.type === "fill" ? `<button type="button" class="btn-secondary" id="check-btn">تحقق من الإجابة</button>` : ""}}</div>
          <div class="btn-group">${{!isLast ? `<button type="button" class="btn-primary" id="next-btn">التالي</button>` : `<button type="button" class="btn-primary" id="finish-btn">تصحيح الاختبار وحفظ النتيجة</button>`}}</div>
        </div>
      `;
      if (q.type === "mcq") {{
        stage.querySelectorAll('input[type="radio"]').forEach((radio) => {{
          radio.addEventListener("change", (e) => {{
            if (state.mcqLocked[q.index]) return;
            state.mcqAnswers[q.index] = Number(e.target.value);
            state.mcqLocked[q.index] = true;
            state.checked[key] = true;
            syncMcqVisualState(q, stage);
            syncNextButtonState(q, stage);
            updateHeader();
          }});
        }});
      }} else if (q.type === "fill") {{
        const inp = document.getElementById("fill_input");
        inp.addEventListener("input", (e) => {{ state.fillAnswers[q.index] = e.target.value; syncNextButtonState(q, stage); updateHeader(); }});
        inp.addEventListener("keydown", (e) => {{ if (e.key === "Enter") {{ e.preventDefault(); state.checked[key] = true; renderCurrentQuestion(); updateHeader(); }} }});
      }} else {{
        const ta = document.getElementById("essay_input");
        ta.addEventListener("input", (e) => {{ state.essayAnswers[q.index] = e.target.value; syncNextButtonState(q, stage); updateHeader(); }});
      }}
      const checkBtn = document.getElementById("check-btn");
      if (checkBtn) checkBtn.addEventListener("click", () => {{ state.checked[key] = true; renderCurrentQuestion(); updateHeader(); }});
      const nextBtn = document.getElementById("next-btn");
      if (nextBtn) nextBtn.addEventListener("click", goToNextQuestion);
      const finishBtn = document.getElementById("finish-btn");
      if (finishBtn) finishBtn.addEventListener("click", gradeQuiz);
      syncNextButtonState(q, stage);
    }}
    function getWrongIndices() {{ return QUESTIONS.map((q, idx) => ({{ ev: evaluateQuestion(q), idx }})).filter(({{ ev }}) => ev.ok === false).map(({{ idx }}) => idx); }}
    function renderSummary() {{
      const score = computeAutoScore();
      const summary = document.getElementById("summary-card");
      const wrongIndices = getWrongIndices();
      summary.classList.remove("hidden");
      document.getElementById("score-box").textContent = `النتيجة التلقائية (الاختيار + الإكمال): ${{score.correct}} / ${{score.total}} (${{score.pct}}%)`;
      const buttonsHtml = QUESTIONS.map((q, idx) => {{
        const ev = evaluateQuestion(q);
        const mark = ev.ok === true ? "✓" : ev.ok === false ? "✕" : "•";
        return `<button type="button" class="btn-secondary" onclick="jumpToQuestion(${{idx}})">${{mark}} س${{idx + 1}}</button>`;
      }}).join("");
      const retryWrongBtn = wrongIndices.length ? `<button type="button" class="btn-primary" onclick="retryWrongQuestions()">إعادة الأسئلة الخطأ (${{wrongIndices.length}})</button>` : "";
      document.getElementById("review-list").innerHTML = buttonsHtml + retryWrongBtn + `<button type="button" class="btn-secondary" onclick="resetQuiz()">إعادة الاختبار كاملًا</button>`;
    }}
    function gradeQuiz() {{
      QUESTIONS.forEach((q) => {{ state.checked[`${{q.type}}_${{q.index}}`] = true; if (q.type === "mcq") state.mcqLocked[q.index] = true; }});
      const score = computeAutoScore();
      if (window.QuizProgress && typeof window.QuizProgress.save === "function") window.QuizProgress.save(QUIZ.code, {{ score: score.correct, total: score.total, pct: score.pct }});
      renderSummary(); renderCurrentQuestion(); updateHeader();
    }}
    window.jumpToQuestion = function (idx) {{ state.current = idx; renderCurrentQuestion(); updateHeader(); }};
    window.retryWrongQuestions = function () {{
      const wrongIndices = getWrongIndices();
      if (!wrongIndices.length) return;
      wrongIndices.forEach((idx) => {{
        const q = QUESTIONS[idx];
        delete state.checked[`${{q.type}}_${{q.index}}`];
        if (q.type === "mcq") {{ delete state.mcqAnswers[q.index]; delete state.mcqLocked[q.index]; }}
        else if (q.type === "fill") delete state.fillAnswers[q.index];
        else delete state.essayAnswers[q.index];
      }});
      state.current = wrongIndices[0];
      document.getElementById("summary-card").classList.add("hidden");
      renderCurrentQuestion(); updateHeader();
    }};
    window.resetQuiz = function () {{
      state.current = 0; state.mcqAnswers = {{}}; state.fillAnswers = {{}}; state.essayAnswers = {{}}; state.checked = {{}}; state.mcqLocked = {{}};
      initMcqOrder(); document.getElementById("summary-card").classList.add("hidden"); renderCurrentQuestion(); updateHeader();
    }};
    initMcqOrder(); renderCurrentQuestion(); updateHeader();
  </script>
</body>
</html>
"""

def extract_quiz_object(html: str, path: Path) -> dict:
    match = re.search(r"(?:const|let|var)\s+QUIZ\s*=\s*(\{.*?\});", html, re.S)
    if not match:
        raise ValueError(f"تعذر العثور على QUIZ في {path}")
    raw = match.group(1).strip()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        cleaned = re.sub(r",\s*([}\]])", r"\1", raw)
        cleaned = re.sub(r"(?m)^\s*([A-Za-z0-9_]+)\s*:", r'"\1":', cleaned)
        return json.loads(cleaned)

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dir", required=True)
    parser.add_argument("--grade", default="الصف الخامس الابتدائي")
    parser.add_argument("--subject", default="التربية الدينية الإسلامية")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    target_dir = Path(args.dir)
    converted, skipped, failed = 0, 0, []

    for path in sorted(target_dir.glob("*.html")):
        html = path.read_text(encoding="utf-8")
        if not args.force and "const QUESTIONS =" in html and "initMcqOrder()" in html:
            skipped += 1
            continue
        try:
            quiz = extract_quiz_object(html, path)
            code = quiz.get("code", "")
            unit_match = re.search(r"(U\d+)", code, re.I)
            unit_label = UNIT_NAMES.get(unit_match.group(1).upper(), code or "الوحدة الأولى")
            badge_text = f"{args.grade} - {args.subject} - {unit_label}"
            rendered = TEMPLATE.format(
                badge_text=badge_text,
                title=quiz.get("title", path.stem),
                quiz_json=json.dumps(quiz, ensure_ascii=False),
            )
            path.write_text(rendered, encoding="utf-8")
            converted += 1
        except Exception as exc:
            failed.append((path.name, str(exc)))

    print(f"Converted: {converted} | Skipped: {skipped} | Failed: {len(failed)}")
    for name, err in failed:
        print(f"  - {name}: {err}")

if __name__ == "__main__":
    main()
