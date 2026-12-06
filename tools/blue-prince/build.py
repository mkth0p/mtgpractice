"""Builds the generated parts of the Blue Prince casebook (blue-prince/) from ju's archive.

Usage: python3 -I tools/blue-prince/build.py <path to the unzipped Mount_Holly_Investigation folder>

Writes:
  blue-prince/img/P###.jpg        the 166 original photos, unchanged bytes
  blue-prince/img/t/P###.jpg      the archive's thumbnails
  blue-prince/img/ref/*.jpg       the archive's contrast-enhanced copies (PNG -> JPEG)
  blue-prince/archive/*           the README, the six notes and the CSV trackers, unchanged
  blue-prince/gen.js              photo index + the six notes rendered to HTML (BP_GEN)
Hand-written content (map layouts, casebook entries, tables) lives in blue-prince/data.js."""
import csv, hashlib, html, json, os, re, shutil, sys

SRC = sys.argv[1]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "blue-prince")
from PIL import Image

def out(*p):
    f = os.path.join(ROOT, *p)
    os.makedirs(os.path.dirname(f), exist_ok=True)
    return f

# ---- photos -------------------------------------------------------------
idx = json.load(open(os.path.join(SRC, "photo_index.json"), encoding="utf-8"))
page = open(os.path.join(SRC, "START_HERE.html"), encoding="utf-8").read()
cards = re.findall(r'<article class="photo searchable" id="(P\d+)">.*?<b>(P\d+) · ([^<]*)</b><div>(.*?)</div><small>(.*?)</small>', page, flags=re.S)
cap = {c[0]: (html.unescape(c[2]).replace("Day ", ""), html.unescape(c[3]), html.unescape(c[4])) for c in cards}
photos = []
for x in idx:
    pid = x["id"]
    src = os.path.join(SRC, x["path"])
    data = open(src, "rb").read()
    assert hashlib.sha256(data).hexdigest() == x["sha256"], pid
    shutil.copyfile(src, out("img", pid + ".jpg"))
    shutil.copyfile(os.path.join(SRC, "reference", "thumbnails", pid + ".jpg"), out("img", "t", pid + ".jpg"))
    day, title, orig = cap.get(pid, (x["day"], x["title"], ""))
    photos.append({"id": pid, "day": day, "title": title, "file": x["source"], "orig": orig})

# enhanced copies made earlier in the investigation (not new evidence)
REF = {"normimage-1796493772333.jpg.png": "P098", "normimage-1796493785027.jpg.png": "P099",
       "normimage-1796493790028.jpg.png": "P100", "normimage-1796493795789.jpg.png": "P101",
       "cropimage-1796493772333.jpg.png": "P098", "cropimage-1796493785027.jpg.png": "P099",
       "cropimage-1796493790028.jpg.png": "P100", "cropimage-1796493795789.jpg.png": "P101",
       "botimage-1796493772333.jpg.png": "P098", "botimage-1796493785027.jpg.png": "P099",
       "botimage-1796493790028.jpg.png": "P100", "botimage-1796493795789.jpg.png": "P101",
       "music59.png": "P060", "music81.png": "P082"}
refs = {}
for name, pid in REF.items():
    im = Image.open(os.path.join(SRC, "reference", name)).convert("L")
    stem = name.split(".")[0]
    im.save(out("img", "ref", stem + ".jpg"), quality=82, optimize=True)
    kind = "contrast" if stem.startswith(("norm", "music")) else "crop" if stem.startswith("crop") else "bottom lines"
    refs.setdefault(pid, []).append({"src": "img/ref/" + stem + ".jpg", "kind": kind})
for p in photos:
    if p["id"] in refs: p["ref"] = refs[p["id"]]

# ---- archive files ------------------------------------------------------
for f in ["README.md", "photo_index.csv", "notes/01_Playthrough_Journal.md", "notes/02_Puzzle_Dossiers.md",
          "notes/03_Underground_and_Drafting.md", "notes/04_Lore_and_Identity.md", "notes/05_Alzara_and_Player_Theories.md",
          "notes/06_Player_Comments_and_Corrections.md", "trackers/drawing_grid.csv", "trackers/open_leads.csv",
          "trackers/permanent_progress.csv", "trackers/sanctum_keys.csv"]:
    shutil.copyfile(os.path.join(SRC, f), out("archive", os.path.basename(f)))

# ---- tiny markdown renderer (only what the notes use) ---------------------
def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<em>\1</em>", s)
    s = re.sub(r"\bP(\d{3})\b", r'<a class="pref" href="#photo/P\1" data-photo="P\1">P\1</a>', s)
    return s

def md(text):
    lines = text.replace("﻿", "").split("\n")
    o, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            j = i + 1
            while j < len(lines) and not lines[j].startswith("```"): j += 1
            o.append("<pre>" + html.escape("\n".join(lines[i + 1:j])) + "</pre>"); i = j + 1; continue
        m = re.match(r"(#{1,4}) (.*)", ln)
        if m:
            n = len(m.group(1)) + 1
            o.append(f"<h{n}>{inline(m.group(2))}</h{n}>"); i += 1; continue
        if ln.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]
            t = "<div class=\"tw\"><table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
            t += "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body)
            o.append(t + "</tbody></table></div>"); continue
        if ln.startswith(">"):
            q = []
            while i < len(lines) and lines[i].startswith(">"):
                q.append(inline(lines[i][1:].strip())); i += 1
            o.append("<blockquote>" + "<br>".join(q) + "</blockquote>"); continue
        if re.match(r"- ", ln) or re.match(r"\d+\. ", ln):
            tag = "ul" if ln.startswith("- ") else "ol"
            items = []
            while i < len(lines) and (re.match(r"- ", lines[i]) or re.match(r"\d+\. ", lines[i])):
                items.append(inline(re.sub(r"^(- |\d+\. )", "", lines[i]))); i += 1
            o.append(f"<{tag}>" + "".join(f"<li>{x}</li>" for x in items) + f"</{tag}>"); continue
        if not ln.strip(): i += 1; continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r"(#|\||>|- |\d+\. |```)", lines[i]):
            para.append(inline(lines[i].rstrip())); i += 1
        o.append("<p>" + " ".join(para) + "</p>")
    return "\n".join(o)

notes = []
for f in sorted(os.listdir(os.path.join(SRC, "notes"))):
    t = open(os.path.join(SRC, "notes", f), encoding="utf-8").read()
    title = re.match(r"# (.*)", t).group(1)
    notes.append({"file": f, "title": title, "html": md(t)})
readme = open(os.path.join(SRC, "README.md"), encoding="utf-8").read()
notes.insert(0, {"file": "README.md", "title": "Archive README", "html": md(readme)})

def tracker(name):
    with open(os.path.join(SRC, "trackers", name), encoding="utf-8-sig") as fh:
        return list(csv.reader(fh))
trackers = {n[:-4]: tracker(n) for n in ["drawing_grid.csv", "open_leads.csv", "permanent_progress.csv", "sanctum_keys.csv"]}

gen = {"photos": photos, "notes": notes, "trackers": trackers}
with open(out("gen.js"), "w", encoding="utf-8") as fh:
    fh.write("/* Generated by tools/blue-prince/build.py from ju's archive. Do not edit by hand. */\n")
    fh.write("window.BP_GEN = " + json.dumps(gen, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(photos), "photos,", sum(len(v) for v in refs.values()), "enhanced copies,", len(notes), "notes")
