#!/usr/bin/env python3
"""Write src/content/media.json: {"/wp-content/...": [width, height]} for every raster in public/."""
import json, os
from PIL import Image
out = {}
for root, _, files in os.walk("public"):
    for f in files:
        if f.lower().endswith((".webp", ".jpg", ".jpeg", ".png", ".gif")):
            p = os.path.join(root, f)
            try:
                with Image.open(p) as im:
                    out["/" + os.path.relpath(p, "public").replace(os.sep, "/")] = list(im.size)
            except Exception as e:
                print("skip", p, e)
json.dump(dict(sorted(out.items())), open("src/content/media.json", "w"), indent=0)
print(len(out), "images")
