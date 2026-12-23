from pathlib import Path
import re

ROOT = Path(".")
TARGET_FOLDERS = ["grade5", "prep3"]

THEME_SCRIPT = '  <script src="/HeroQuizzes/assets/quiz-theme.js"></script>\n'
PROGRESS_SCRIPT = '  <script src="../../quiz-progress.js"></script>\n'

HOOK_CALL = (
    '      if (window.HeroQuizProgress) {\n'
    '        const _score = typeof score !== "undefined" ? Number(score) : undefined;\n'
    '        const _total = typeof activeQuestions !== "undefined" && Array.isArray(activeQuestions)\n'
    '          ? activeQuestions.length\n'
    '          : (typeof ALL_QUESTIONS !== "undefined" && Array.isArray(ALL_QUESTIONS) ? ALL_QUESTIONS.length : undefined);\n'
    '        window.HeroQuizProgress.markCompleted({ score: _score, total: _total });\n'
    '      }\n'
)

RESULT_FUNC_PATTERNS = [
    r"(function\s+showResult\s*\([^)]*\)\s*\{)",
    r"(function\s+finishQuiz\s*\([^)]*\)\s*\{)",
    r"(function\s+renderResult\s*\([^)]*\)\s*\{)",
]

SOUND_PATH_PATTERN = re.compile(
    r'(["\'])(?:\./|\.\./)*(?:assets/)?(correct|wrong)\.mp3(?:\?[^"\']*)?\1',
    re.IGNORECASE,
)

updated_files = []
needs_manual_hook = []

for folder in TARGET_FOLDERS:
    base = ROOT / folder
    if not base.exists():
        continue

    for html_file in sorted(base.rglob("*.html")):
        content = html_file.read_text(encoding="utf-8")
        before = content

        # 1) Rewrite direct/relative correct.mp3 & wrong.mp3 references to unified assets path
        content = SOUND_PATH_PATTERN.sub(
            lambda m: f'{m.group(1)}/HeroQuizzes/assets/{m.group(2).lower()}.mp3{m.group(1)}',
            content,
        )

        # 2) Ensure quiz-theme.js is loaded before quiz-progress.js (or before </body>)
        if "quiz-theme.js" not in content:
            if "quiz-progress.js" in content:
                content = re.sub(
                    r'([ \t]*<script[^>]*quiz-progress\.js[^>]*></script>)',
                    THEME_SCRIPT.rstrip("\n") + r"\n\1",
                    content,
                    count=1,
                )
            elif "</body>" in content:
                content = content.replace("</body>", f"{THEME_SCRIPT}</body>", 1)

        # 3) Ensure quiz-progress.js is loaded
        if "quiz-progress.js" not in content and "</body>" in content:
            content = content.replace("</body>", f"{PROGRESS_SCRIPT}</body>", 1)

        # 4) Ensure completion hook exists inside result functions
        hooked = "HeroQuizProgress.markCompleted" in content
        if not hooked:
            for pattern in RESULT_FUNC_PATTERNS:
                if re.search(pattern, content):
                    content = re.sub(pattern, r"\1\n" + HOOK_CALL, content, count=1)
                    hooked = True
                    break

        if content != before:
            html_file.write_text(content, encoding="utf-8")
            updated_files.append(str(html_file))

        if not hooked:
            needs_manual_hook.append(str(html_file))

print(f"تم تحديث {len(updated_files)} ملف:")
for f in updated_files:
    print(" -", f)

if needs_manual_hook:
    print(f"\nملفات أُضيف لها quiz-progress.js وتحتاج تحديد دالة النتيجة يدوياً ({len(needs_manual_hook)}):")
    for f in needs_manual_hook:
        print(" *", f)
