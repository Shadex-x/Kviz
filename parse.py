import re
import json
import os

md_path = r"C:\Users\Aleksa\.gemini\antigravity\brain\0387b0a9-e645-481c-8341-ecd45c6f032d\kviz_pitanja.md"
js_path = r"C:\Users\Aleksa\.gemini\antigravity\scratch\kviz-sajt\questions.js"

os.makedirs(os.path.dirname(js_path), exist_ok=True)

with open(md_path, "r", encoding="utf-8") as f:
    text = f.read()

pattern = re.compile(
    r"\*\*(\d+)\.\s+(.*?)\*\*\s+a\)\s+(.*?)\s+b\)\s+(.*?)\s+c\)\s+(.*?)\s+d\)\s+(.*?)\s+\*\*Tačan odgovor:\*\*\s+([a-d])",
    re.DOTALL | re.IGNORECASE
)

matches = pattern.findall(text)
questions = []
for m in matches:
    num, q, a, b, c, d, ans = m
    questions.append({
        "question": q.strip().replace('\n', ' '),
        "options": {
            "a": a.strip(),
            "b": b.strip(),
            "c": c.strip(),
            "d": d.strip()
        },
        "answer": ans.strip().lower()
    })

print(f"Found {len(questions)} questions.")

with open(js_path, "w", encoding="utf-8") as f:
    f.write("const allQuestions = " + json.dumps(questions, indent=2, ensure_ascii=False) + ";\n")
