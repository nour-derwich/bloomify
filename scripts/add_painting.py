#!/usr/bin/env python3
"""
Add a painting to the Bloomify collection.

    python3 scripts/add_painting.py PHOTO --title "Quiet Tulip" --medium "Acrylic on Canvas" \
        --alt "Describe what the painting shows." [--corners "TLx,TLy TRx,TRy BRx,BRy BLx,BLy"]

What it does
  1. Cuts the painting out of the photo. With --corners (the four corners of the canvas in the
     photo, clockwise from the top-left, in pixels) a photo taken at an angle is straightened into
     a flat rectangle. With --box "x0,y0,x1,y1" it is a plain rectangular crop. With neither, the
     whole photo is used as it is.
  2. Writes src/assets/images/collection/<slug>.webp and <slug>.jpg.
  3. Adds (or updates) the entry in src/data/collection.json: that file is the only thing you edit
     by hand afterwards (title, medium, alt text, order).

The site picks the new work up by itself: it appears at the end of the Gallery walk, numbered after
the last plate. Needs Python 3 with Pillow (pip install pillow). No other tooling.

--medium is optional: leave it out (or "") and the wall label simply shows no medium line.
Re-running with the same --slug replaces that painting's image and details.
"""
import argparse
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "src" / "assets" / "images" / "collection"
DATA = ROOT / "src" / "data" / "collection.json"
MAX_EDGE = 1400  # never larger than this on the long side
MIN_EDGE = 1100  # small photos are enlarged to this long side (see --min-edge) so the browser does not have to
INSET = 0.008  # pull each corner this far toward the centre so frame/background never bleeds in


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "painting"


def parse_points(text: str, count: int) -> list[tuple[float, float]]:
    pts = [tuple(float(v) for v in part.split(",")) for part in text.replace(";", " ").split()]
    if len(pts) != count or any(len(p) != 2 for p in pts):
        sys.exit(f"expected {count} x,y pairs, got: {text!r}")
    return pts  # type: ignore[return-value]


def dist(a, b) -> float:
    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5


def straighten(img: Image.Image, corners, min_edge: int) -> Image.Image:
    cx = sum(p[0] for p in corners) / 4
    cy = sum(p[1] for p in corners) / 4
    tl, tr, br, bl = [(x + (cx - x) * INSET, y + (cy - y) * INSET) for x, y in corners]
    w = round((dist(tl, tr) + dist(bl, br)) / 2)
    h = round((dist(tl, bl) + dist(tr, br)) / 2)
    # Sample straight into a larger output (one resampling step, not crop-then-enlarge).
    k = max(1.0, min_edge / max(w, h))
    w, h = round(w * k), round(h * k)
    # PIL's QUAD wants the source corners as NW, SW, SE, NE.
    quad = (*tl, *bl, *br, *tr)
    return img.transform((w, h), Image.QUAD, quad, Image.BICUBIC)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("photo", type=Path)
    ap.add_argument("--title", required=True)
    ap.add_argument("--medium", default="")
    ap.add_argument("--alt", required=True, help="What the painting shows (for screen readers / search).")
    ap.add_argument("--slug", help="File name stem (default: from the title).")
    ap.add_argument("--corners", help='"TLx,TLy TRx,TRy BRx,BRy BLx,BLy" in photo pixels, clockwise from top-left.')
    ap.add_argument("--min-edge", type=int, default=MIN_EDGE, help="Enlarge small paintings so the long side is at least this many px (default %(default)s).")
    ap.add_argument("--box", help='"x0,y0,x1,y1" plain crop in photo pixels.')
    args = ap.parse_args()

    img = Image.open(args.photo).convert("RGB")
    if args.corners:
        img = straighten(img, parse_points(args.corners, 4), args.min_edge)
    elif args.box:
        x0, y0, x1, y1 = (float(v) for v in args.box.split(","))
        img = img.crop((round(x0), round(y0), round(x1), round(y1)))
        k = max(1.0, args.min_edge / max(img.size))
        if k > 1:
            img = img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)
    scale = min(1.0, MAX_EDGE / max(img.size))
    if scale < 1:
        img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)

    # A light unsharp mask restores the edge contrast that enlarging softens.
    img = img.filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=3))

    slug = args.slug or slugify(args.title)
    IMAGES.mkdir(parents=True, exist_ok=True)
    img.save(IMAGES / f"{slug}.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    img.save(IMAGES / f"{slug}.webp", "WEBP", quality=86, method=6)

    entries = json.loads(DATA.read_text()) if DATA.exists() else []
    entry = {"slug": slug, "title": args.title, "medium": args.medium, "alt": args.alt, "width": img.width, "height": img.height}
    for i, e in enumerate(entries):
        if e["slug"] == slug:
            entries[i] = entry
            break
    else:
        entries.append(entry)
    DATA.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + "\n")
    print(f"added {slug}: {img.width}x{img.height}  ->  plate No. {7 + entries.index(entry) + 1:02d}")


if __name__ == "__main__":
    main()
