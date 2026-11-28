// The Gallery "walk": seven rooms, one per painting in gallery.ts (same order). Each room is a
// full-screen photograph of a sunlit hall with the painting hung on its wall. The four photographs
// repeat in a fixed order: Studio Gallery Wall, Classical Gallery with Bust, Elegance in a Classic
// Gallery, Work in Progress Studio.
import studioWall from "@/assets/images/museum/walk/studio-wall.webp";
import elegance from "@/assets/images/museum/walk/elegance.webp";
import classicalBust from "@/assets/images/museum/walk/classical-bust.webp";
import classicalBustSm from "@/assets/images/museum/walk/classical-bust-sm.webp";
import workInProgress from "@/assets/images/museum/walk/work-in-progress.webp";
import workInProgressSm from "@/assets/images/museum/walk/work-in-progress-sm.webp";

export interface WalkBackground {
  /** Full-size WebP: 1600px wide for the landscape halls, 900px wide for the portrait ones. */
  src: string;
  /** Smaller WebP for phones (portrait halls only; landscape halls are already 1600px). */
  srcSm?: string;
  width: number;
  height: number;
  /** One-line description for assistive tech and image search. */
  label: string;
}

export const walkBackgrounds = {
  studioWall: { src: studioWall, width: 1600, height: 900, label: "Sunlit studio gallery wall with a marble bust and an easel" },
  classicalBust: {
    src: classicalBust,
    srcSm: classicalBustSm,
    width: 900,
    height: 1599,
    label: "Sunlit classical gallery with a marble bust, an arched wall and a leather bench",
  },
  elegance: { src: elegance, width: 1600, height: 900, label: "Sunlit gallery with a floral painting, a bench and arched windows" },
  workInProgress: {
    src: workInProgress,
    srcSm: workInProgressSm,
    width: 900,
    height: 1350,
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

const { studioWall: A, classicalBust: B, elegance: C, workInProgress: D } = walkBackgrounds;

/** Index-aligned with `galleryPieces`. */
export const walkRooms: WalkRoom[] = [
  { background: A, ax: 0.5, ay: 0.4, pw: 0.24 },
  { background: B, ax: 0.55, ay: 0.42, pw: 0.46 },
  { background: C, ax: 0.47, ay: 0.38, pw: 0.22 },
  { background: D, ax: 0.55, ay: 0.32, pw: 0.46 },
  { background: A, ax: 0.5, ay: 0.4, pw: 0.24 },
  { background: B, ax: 0.55, ay: 0.42, pw: 0.46 },
  { background: C, ax: 0.47, ay: 0.38, pw: 0.22 },
];
