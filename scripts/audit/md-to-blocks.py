#!/usr/bin/env python3
"""
Convert audited Markdown snapshots of the legacy WordPress pages (docs/audit/content/*.md)
into JSON content blocks (src/content/pages/*.json) rendered by <ContentBlocks/>.

Content is carried over verbatim (developers do not rewrite SEO copy). Only mechanical
changes are applied: absolute sbmedical.org links -> root-relative, legacy page chrome removed
(repeated YouTube block, search widget, form-plugin internals), image links grouped into galleries.

Usage: python3 scripts/audit/md-to-blocks.py docs/audit/content src/content/pages
"""
import json
import os
import re
import sys

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

LINK_RE = re.compile(r"\[([^\[\]]*)\]\(([^)]*)\)")
IMG_RE = re.compile(r"!\[([^\]]*)\]\(([^)]+)\)")
TIME_RE = re.compile(r"^\d{1,2}:\d{2}\s*(AM|PM)?\s*(-\s*\d{1,2}:\d{2}\s*(AM|PM))?\s*\+?$|^\d{1,2}:\d{2}\s*(AM|PM)\s*\+$", re.I)


def local(url):
    url = (url or "").strip()
    url = re.sub(r"^https?://(www\.)?sbmedical\.org", "", url)
    return url or "/"


def clean_inline(s):
    s = re.sub(r"[\ue000-\uf8ff]", "", s)  # Divi icon-font glyphs (Private Use Area)
    s = re.sub(r"\s+", " ", s).strip()
    s = LINK_RE.sub(lambda m: f"[{m.group(1).strip()}]({local(m.group(2))})" if m.group(2) not in ("", "#") else m.group(1).strip(), s)
    s = re.sub(r"\*\*\s*\*\*", " ", s)
    parts = s.split("**")
    if len(parts) % 2 == 1:  # balanced: odd segments are bold runs; trim inside, keep outer spacing
        out = []
        for i, seg in enumerate(parts):
            if i % 2:
                lead = " " if seg[:1].isspace() else ""
                trail = " " if seg[-1:].isspace() else ""
                out.append(f"{lead}**{seg.strip()}**{trail}" if seg.strip() else seg)
            else:
                out.append(seg)
        s = "".join(out)
    else:
        s = s.replace("**", "")
    return re.sub(r"\s+", " ", s).strip()


def parse(md):
    body = md.split("\n---\n", 1)[1] if md.startswith("---") else md
    body = body.split("##### Our YouTube Channel")[0]
    body = re.sub(r"\n(Search\n \[FIELD.*|## Recent Posts[\s\S]*)$", "", body)
    # collapse "[\n![alt](thumb)\n](full)" image links onto one line
    body = re.sub(r"\[\s*\n?\s*(!\[[^\]]*\]\([^)]+\))\s*\n?\s*\]\(([^)]+)\)", r"\1{{href:\2}}", body)
    lines = [l.rstrip() for l in body.split("\n")]
    blocks, h1 = [], None
    para = []

    def flush():
        nonlocal para
        if para:
            text = clean_inline(" ".join(para))
            if text:
                links_only = LINK_RE.sub("", text).strip() == "" and LINK_RE.search(text)
                if links_only:
                    items = [{"text": m.group(1).rstrip("$ ").strip(), "href": m.group(2)} for m in LINK_RE.finditer(text)]
                    items = [i for i in items if i["text"] not in ("", "!")]
                    if items:
                        blocks.append({"t": "buttons", "items": items})
                elif TIME_RE.match(text):
                    blocks.append({"t": "time", "text": text})
                elif text not in ("!", "$"):
                    blocks.append({"t": "p", "text": text})
        para = []

    for raw in lines:
        line = raw.strip()
        if not line or "[FIELD" in line:
            flush()
            continue
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            flush()
            lvl, txt = len(m.group(1)), clean_inline(m.group(2))
            if lvl == 1 and h1 is None:
                h1 = txt
            elif txt:
                blocks.append({"t": "h", "level": lvl, "text": txt})
            continue
        im = IMG_RE.search(line)
        if im:
            flush()
            href = re.search(r"\{\{href:([^}]+)\}\}", line)
            src = local(im.group(2))
            item = {"src": src, "alt": im.group(1).strip()}
            if href:
                item["href"] = local(href.group(1))
            if href and blocks and blocks[-1]["t"] == "gallery":
                blocks[-1]["items"].append(item)
            elif href:
                blocks.append({"t": "gallery", "items": [item]})
            else:
                blocks.append({"t": "img", **item})
            continue
        fm = re.match(r"^\[IFRAME\]\((.*)\)$", line)
        if fm:
            flush()
            src = fm.group(1)
            kind = "youtube" if "youtube" in src else "vimeo" if "vimeo" in src else "map" if "google.com/maps" in src else "form" if "jotform" in src else "other"
            blocks.append({"t": "embed", "kind": kind, "src": src})
            continue
        if line.startswith("- "):
            flush()
            txt = clean_inline(line[2:])
            if not txt:
                continue
            if blocks and blocks[-1]["t"] == "ul":
                blocks[-1]["items"].append(txt)
            else:
                blocks.append({"t": "ul", "items": [txt]})
            continue
        # a lone time line / short schedule meta line becomes its own paragraph
        if TIME_RE.match(line):
            flush()
            para = [line]
            flush()
            continue
        # a bold lead-in on its own line (legacy <br>) starts a new paragraph
        if line.startswith("**") and para:
            flush()
        para.append(line)
    flush()
    # merge gallery singletons that were split by a caption paragraph into figure blocks
    return h1, blocks


meta_re = re.compile(r"^(\w+): (.*)$", re.M)
for name in sorted(os.listdir(SRC)):
    if not name.endswith(".md"):
        continue
    md = open(os.path.join(SRC, name), encoding="utf-8").read()
    head = md.split("\n---\n", 1)[0]
    meta = dict(meta_re.findall(head))
    h1, blocks = parse(md)
    slug = name[:-3]
    json.dump({"legacy": meta, "h1": h1, "blocks": blocks}, open(os.path.join(OUT, slug + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{slug}: h1={h1!r} blocks={len(blocks)}")
