#!/usr/bin/env python3
"""
Mechanical curation of converted legacy content (run after md-to-blocks.py).
Every change here is structural (legacy page-builder artifacts), never a copy rewrite.
Logged in docs/audit/CONTENT-CURATION.md.
"""
import json
import os

D = "src/content/pages"


def load(n):
    return json.load(open(os.path.join(D, n + ".json"), encoding="utf-8"))


def save(n, d):
    json.dump(d, open(os.path.join(D, n + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)


# 1. Ashara Scholarships: remove empty Divi divider paragraphs; restore essay PDF links that
#    Divi stored in JavaScript (et_link_options_data) so they were not crawlable before.
d = load("ashara-scholarships")
essays = {
    "Mohammad bhai Z.": "/wp-content/uploads/essay-01.pdf",
    "Zainab bhen M.": "/wp-content/uploads/essay-02.pdf",
    "Mustansir bhai P.": "/wp-content/uploads/essay-03.pdf",
}
blocks, essay_items = [], []
for b in d["blocks"]:
    if b["t"] == "p" and b["text"] in ("", "-"):
        continue
    if b["t"] == "p" and b["text"] in essays:
        essay_items.append(f"[{b['text']} (PDF)]({essays[b['text']]})")
        continue
    blocks.append(b)
blocks.append({"t": "ul", "items": essay_items})
d["blocks"] = blocks
save("ashara-scholarships", d)

# 2. 2024 conference post: legacy tab labels + one merged gallery -> two labelled galleries.
d = load("sbmaa-annual-medical-conference-2024")
g = next(b for b in d["blocks"] if b["t"] == "gallery")
darees = [i for i in g["items"] if "darees" in i["src"]]
conf = [i for i in g["items"] if "conference" in i["src"]]
d["blocks"] = [
    {"t": "h", "level": 2, "text": "Darees"},
    {"t": "p", "text": "Friday, 08th Nov"},
    {"t": "gallery", "items": darees},
    {"t": "h", "level": 2, "text": "Conference"},
    {"t": "p", "text": "Saturday - Sunday, 09th Nov - 10th Nov"},
    {"t": "gallery", "items": conf},
]
save("sbmaa-annual-medical-conference-2024", d)

# 3. Posts: the leading date paragraph becomes structured metadata (rendered as <time>).
for n, iso in (("sbmaa-annual-medical-conference-2022", "2022-10-15"), ("sbmaa-annual-medical-conference-2023", "2023-05-15"), ("sbmaa-annual-medical-conference-2024", "2024-06-21")):
    d = load(n)
    if d["blocks"] and d["blocks"][0]["t"] == "p" and d["blocks"][0]["text"][:3] in ("Oct", "May"):
        d["blocks"] = d["blocks"][1:]
    d["datePublished"] = iso
    save(n, d)

# 4. Sponsor: drop the legacy Contact Form 7 lead-in line (the form is rebuilt as a component).
d = load("sponsor")
d["blocks"] = [b for b in d["blocks"] if not (b["t"] == "p" and b["text"].startswith("Fill out the form below"))]
save("sponsor", d)

print("patched")

# 5. Sponsor: legacy <br> split "Display table at Hyatt / Regency Hotel on Saturday" into two bullets.
d = load("sponsor")
for b in d["blocks"]:
    if b["t"] == "ul":
        items, skip = [], False
        for i, it in enumerate(b["items"]):
            if skip:
                skip = False
                continue
            if it == "Display table at Hyatt" and i + 1 < len(b["items"]) and b["items"][i + 1].startswith("Regency Hotel"):
                items.append(f"{it} {b['items'][i + 1]}")
                skip = True
            else:
                items.append(it)
        b["items"] = items
save("sponsor", d)
print("patched sponsor bullets")

# 6. MILES: legacy buttons used the raw URL as their text (overflowed on phones, unclear link
#    purpose). Label each with its own step heading's action; URLs unchanged.
d = load("miles")
labels = {
    "https://pci.jotform.com/form/260405454177153": "Register",
    "https://chat.whatsapp.com/IcEjNdnFZaKAtPkXzTVS2x": "Join WhatsApp",
    "https://join.thestepupapp.com/E77ZvO": "Join StepUp",
}
for b in d["blocks"]:
    if b["t"] == "buttons":
        for it in b["items"]:
            if it["text"] == it["href"] and it["href"] in labels:
                it["text"] = labels[it["href"]]
save("miles", d)
print("patched miles buttons")
