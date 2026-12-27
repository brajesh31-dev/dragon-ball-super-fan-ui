"""Check local Markdown destinations and heading fragments; no network access."""
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
ROOT=Path(__file__).resolve().parent.parent
def anchors(p):
    vals=set(); counters={}
    for line in p.read_text(encoding="utf-8").splitlines():
        h=re.match(r"^#{1,6}\s+(.*?)\s*#*\s*$",line)
        if not h: continue
        s=re.sub(r"[^\w\- ]","",h.group(1).lower()).replace(" ","-")
        n=counters.get(s,0); counters[s]=n+1; vals.add(s if not n else f"{s}-{n}")
    return vals
count=0;errors=[]
for p in sorted(ROOT.rglob("*.md")):
    if any(s in p.relative_to(ROOT).parts for s in (".git","node_modules","_site")): continue
    body=p.read_text(encoding="utf-8")
    body=re.sub(r"(?ms)^```.*?^```\s*$","",body)
    for match in re.finditer(r"!?\[[^\]\n]+\]\(([^\s)]+)\)",body):
        target=match.group(1); u=urlsplit(target)
        if u.scheme or u.netloc:continue
        filename=unquote(u.path)
        dest=(p.parent/filename).resolve() if filename else p
        count+=1
        if ROOT not in dest.parents and dest!=ROOT:
            errors.append((p.relative_to(ROOT),target,"outside root"));continue
        if not dest.exists():
            errors.append((p.relative_to(ROOT),target,"missing"));continue
        if u.fragment and dest.suffix.lower()==".md" and unquote(u.fragment) not in anchors(dest):
            errors.append((p.relative_to(ROOT),target,"missing heading"))
if errors:
    raise SystemExit("\n".join(map(str,errors)))
print(f"Validated {count} local Markdown links and fragments.")
