// The Gallery "walk": seven rooms, one per painting in gallery.ts (same order). Each room is a
// full-screen photograph of a sunlit hall with the painting hung on its wall. The four photographs
// repeat in a fixed order: Studio Gallery Wall, Classical Gallery with Bust, Elegance in a Classic
// Gallery, Work in Progress Studio.
import studioWall from "@/assets/images/museum/walk/studio-wall.webp";
import elegance from "@/assets/images/museum/walk/elegance.webp";
import classicalBust from "@/assets/images/museum/walk/classical-bust.webp";
import workInProgress from "@/assets/images/museum/walk/work-in-progress.webp";

export interface WalkBackground {
  /** WebP at the original resolution (1672px wide landscape halls; 941–1024px wide portrait ones). */
  src: string;
  width: number;
  height: number;
  /** One-line description for assistive tech and image search. */
  label: string;
}

export const walkBackgrounds = {
  studioWall: { src: studioWall, width: 1672, height: 941, label: "Sunlit studio gallery wall with a marble bust and an easel" },
  classicalBust: {
    src: classicalBust,
    width: 941,
    height: 1672,
    label: "Sunlit classical gallery with a marble bust, an arched wall and a leather bench",
  },
  elegance: { src: elegance, width: 1672, height: 941, label: "Sunlit gallery with a floral painting, a bench and arched windows" },
  workInProgress: {
    src: workInProgress,
    width: 1024,
    height: 1536,
    label: "Sunlit work-in-progress studio with brushes, a palette and a marble bust",
  },
} satisfies Record<string, WalkBackground>;

export interface WalkRoom {
  background: WalkBackground;
  /** Where the painting hangs, as fractions of the photograph (0–1). */
  ax: number;
  ay: number;
  /** Painting width as a fraction of the photograph's width (capped by the height limit in CSS). */
  pw: number;
}

import { galleryPieces } from "@/data/gallery";

const { studioWall: A, classicalBust: B, elegance: C, workInProgress: D } = walkBackgrounds;

/** The four hall layouts, repeated in this order for as many works as the gallery holds. */
const layouts: WalkRoom[] = [
  { background: A, ax: 0.5, ay: 0.4, pw: 0.24 },
  { background: B, ax: 0.55, ay: 0.42, pw: 0.46 },
  { background: C, ax: 0.47, ay: 0.38, pw: 0.22 },
  { background: D, ax: 0.55, ay: 0.32, pw: 0.46 },
];

/** Index-aligned with `galleryPieces`; any new painting simply takes the next hall in the cycle. */
export const walkRooms: WalkRoom[] = galleryPieces.map((_, i) => layouts[i % layouts.length]);
