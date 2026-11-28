// Entrance room assets: the sunlit hall, the visitor cut-out and the painting on the wall.
// All WebP. Each has a smaller "-mobile" twin that phones download instead.
import hallWebp from "@/assets/images/museum/entrance/hall.webp";
import hallMobileWebp from "@/assets/images/museum/entrance/hall-mobile.webp";
import visitorWebp from "@/assets/images/museum/entrance/visitor.webp";
import visitorMobileWebp from "@/assets/images/museum/entrance/visitor-mobile.webp";
import paintingWebp from "@/assets/images/museum/entrance/painting.webp";
import paintingMobileWebp from "@/assets/images/museum/entrance/painting-mobile.webp";

export interface EntranceImage {
  /** Desktop / default source (WebP). */
  src: string;
  /** Smaller source for phones (≤820px). */
  srcMobile: string;
  /** Intrinsic size of `src`, used for layout and the aspect ratio. */
  width: number;
  height: number;
  alt: string;
}

/** Sunlit hall, 1400×1408. Anchored to the bottom of the screen so the floor always shows. */
export const ENTRANCE_HALL: EntranceImage = {
  src: hallWebp,
  srcMobile: hallMobileWebp,
  width: 1400,
  height: 1408,
  alt: "",
};

/** The woman in the black dress, transparent cut-out, seen from behind. */
export const ENTRANCE_VISITOR: EntranceImage = {
  src: visitorWebp,
  srcMobile: visitorMobileWebp,
  width: 700,
  height: 1156,
  alt: "A visitor in a black dress stands in the hall, looking at the painting on the wall.",
};

/**
 * The large painting hung on the entrance wall.
 *
 * ⚠ PLACEHOLDER. This image comes from the design mock-up and is NOT one of the seven
 * catalogued works in gallery.ts. To use one of Rania's real paintings, replace this one
 * constant: point `src`/`srcMobile` at her image (WebP), set its real `width`/`height`, and
 * write an `alt` that describes it. Nothing else needs to change; the layout takes its aspect
 * ratio from width/height. (This one has a perspective skew baked in with transparent corners;
 * a flat rectangular painting will simply hang flat.)
 */
export const ENTRANCE_PAINTING: EntranceImage = {
  src: paintingWebp,
  srcMobile: paintingMobileWebp,
  width: 402,
  height: 655,
  alt: "Large placeholder painting hung on the entrance wall: a woman's face in profile, eyes closed, among orange, red and blue flowers.",
};
