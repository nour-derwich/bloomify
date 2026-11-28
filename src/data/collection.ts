// The newer paintings. The single source of truth is collection.json (edit title, medium, alt
// text or order there) plus the images in src/assets/images/collection/. Add a work with
// `python3 scripts/add_painting.py` (see the header of that file): it writes both for you.
// Everything here is picked up automatically and appended to the gallery after the original seven.
import type { GalleryPiece } from "@/data/gallery";
import entries from "@/data/collection.json";

interface CollectionEntry {
  slug: string;
  title: string;
  /** Leave empty when unknown: the wall label then shows no medium line. */
  medium: string;
  alt: string;
  width: number;
  height: number;
}

const urls = import.meta.glob<string>("/src/assets/images/collection/*.{jpg,webp}", {
  eager: true,
  import: "default",
});
const url = (slug: string, ext: "jpg" | "webp") => urls[`/src/assets/images/collection/${slug}.${ext}`];

/** `firstPlate` is the number of the first collection work (the original gallery has 7). */
export function collectionPieces(firstPlate: number): GalleryPiece[] {
  return (entries as CollectionEntry[]).map((e, i) => ({
    src: url(e.slug, "jpg"),
    srcWebp: url(e.slug, "webp"),
    width: e.width,
    height: e.height,
    alt: e.alt,
    plateNo: `No. ${String(firstPlate + i).padStart(2, "0")}`,
    title: e.title,
    medium: e.medium,
  }));
}
