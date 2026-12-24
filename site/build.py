"""Build ../docs/index.html (served by GitHub Pages) from ../recipes/*.md (text) and charts.js (tables)."""
import html, json, re
from pathlib import Path

here = Path(__file__).parent
charts = (here / "charts.js").read_text()
ids = re.findall(r"^'([a-z-]+)': \{group", charts, re.M)

def num(s):
    return sum(int(a) / int(b or 1) for a, b in re.findall(r"(\d+)(?:/(\d+))?", s))

def scale(s):
    """Mark the amounts in prose so the page can scale them."""
    s = s.replace("half a lemon", "1/2 lemon")
    s = re.sub(r"(\d+)–(\d+) tbsp", r"{\1}–{\2 tbsp}", s)
    def mark(m):
        u = m[2].rstrip("s") if m[2] != "tsp" else "tsp"
        return "{%g %s%s}" % (num(m[1]), u, "" if u in ("tsp", "tbsp") else f"|{u}s")
    return re.sub(r"(?<![\d{/–.])(\d+(?: \d/\d|/\d)?) (tbsp|tsp|cups?|lemons?)\b", mark, s)

def inline(s):
    s = html.escape(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\[([^\]]+)\]\(([a-z-]+)\.md\)", r'<a href="#\2">\1</a>', s)
    return re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2">\1</a>', s)

text = {}
for md in sorted((here / "../recipes").glob("*.md")):
    rid = md.stem
    assert rid in ids, f"{rid} has no chart in charts.js"
    head, *rest = re.split(r"^## (.+)\n", md.read_text(), flags=re.M)
    sec = {k: v.strip() for k, v in zip(rest[::2], rest[1::2])}
    meta = {k.lower(): v.strip() for k, v in re.findall(r"^- \*\*(\w+):\*\*(.*)$", head, re.M)}
    lines = [l for l in head.splitlines() if l.strip() and not l.startswith("- **")]
    notes = sec.get("Notes", "")
    # The rice note is itself about a different batch size, so it stays as written.
    if not rid.startswith("instant-pot"):
        notes = scale(notes)
    text[rid] = dict(
        name=html.escape(lines[0][2:]), intro=inline(" ".join(lines[1:])),
        serves=meta["serves"], time=meta["time"], source=inline(meta["source"]),
        steps=[inline(scale(s)) for s in re.findall(r"^\d+\. (.+)$", sec.get("Steps") or sec["Timeline"], re.M)],
        notes=inline(notes))
assert set(ids) == set(text), set(ids) ^ set(text)

page = (here / "template.html").read_text()
page = page.replace("/*CHARTS*/", charts).replace("/*TEXT*/", json.dumps(text, ensure_ascii=False, indent=1))
out = here / "../docs/index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(len(text), "recipes")
