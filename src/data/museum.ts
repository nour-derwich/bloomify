// Environmental images (the museum itself) — deliberately separate from gallery.ts, which holds
// the artist's real paintings. Each has a 900w WebP for phones, a 1672w WebP, and a JPEG fallback.
import archHallJpg from "@/assets/images/museum/arch-hall.jpg";
import archHallWebp from "@/assets/images/museum/arch-hall.webp";
import archHallSm from "@/assets/images/museum/arch-hall-900.webp";
import wallJpg from "@/assets/images/museum/exhibition-wall.jpg";
import wallWebp from "@/assets/images/museum/exhibition-wall.webp";
import wallSm from "@/assets/images/museum/exhibition-wall-900.webp";
import roomJpg from "@/assets/images/museum/moody-room.jpg";
import roomWebp from "@/assets/images/museum/moody-room.webp";
import roomSm from "@/assets/images/museum/moody-room-900.webp";
import studioJpg from "@/assets/images/museum/studio-atelier.jpg";
import studioWebp from "@/assets/images/museum/studio-atelier.webp";
import studioSm from "@/assets/images/museum/studio-atelier-900.webp";

export interface Scene {
  src: string;
  webp: string;
  webpSm: string;
  width: number;
  height: number;
}

const make = (src: string, webp: string, webpSm: string): Scene => ({ src, webp, webpSm, width: 1672, height: 941 });

/** Entrance hall: arched passage, marble bust, a large hung painting, track lighting. */
export const archHall = make(archHallJpg, archHallWebp, archHallSm);
/** The "Bloomify Art Gallery" wall: three paintings, bust on a marble plinth, bench. */
export const exhibitionWall = make(wallJpg, wallWebp, wallSm);
/** A quieter second room with a portrait on the right wall. */
export const moodyRoom = make(roomJpg, roomWebp, roomSm);
/** The sunlit studio: easel, stool, paints, canvases leaning on the wall. */
export const studio = make(studioJpg, studioWebp, studioSm);

import studioWallJpg from "@/assets/images/museum/studio-wall.jpg";
import studioWallWebp from "@/assets/images/museum/studio-wall.webp";
import studioWallMobileJpg from "@/assets/images/museum/studio-wall-mobile.jpg";
import studioWallMobileWebp from "@/assets/images/museum/studio-wall-mobile.webp";

/**
 * The artist's studio wall for the "Follow the Studio" section. Two separate, art-directed
 * pictures (not one cropped): wide 16:9 for ≥900px, tall 2:3 for phones.
 */
export const studioWall = {
  desktop: { webp: studioWallWebp, jpg: studioWallJpg, width: 1672, height: 941 },
  mobile: { webp: studioWallMobileWebp, jpg: studioWallMobileJpg, width: 800, height: 1200 },
};

import galleryBgJpg from "@/assets/images/museum/gallery-sunlit.jpg";
import galleryBgWebp from "@/assets/images/museum/gallery-sunlit.webp";
import galleryBgMobileJpg from "@/assets/images/museum/gallery-sunlit-mobile.jpg";
import galleryBgMobileWebp from "@/assets/images/museum/gallery-sunlit-mobile.webp";
import bustWebp from "@/assets/images/museum/deco/bust.webp";
import vaseWebp from "@/assets/images/museum/deco/vase.webp";
import easelWebp from "@/assets/images/museum/deco/easel.webp";
import stoolWebp from "@/assets/images/museum/deco/stool.webp";
import ivySuppliesWebp from "@/assets/images/museum/deco/ivy-supplies.webp";

/** Sunlit gallery hall: wide for ≥768px, tall for phones (separately composed). */
export const galleryHall = {
  desktop: { webp: galleryBgWebp, jpg: galleryBgJpg },
  mobile: { webp: galleryBgMobileWebp, jpg: galleryBgMobileJpg },
};

/** Transparent cut-outs (real alpha, faint glow halo removed). Decorative only. */
export const deco = {
  bust: { src: bustWebp, width: 700, height: 1146 },
  vase: { src: vaseWebp, width: 700, height: 1063 },
  easel: { src: easelWebp, width: 720, height: 1563 },
  stool: { src: stoolWebp, width: 900, height: 1163 },
  ivySupplies: { src: ivySuppliesWebp, width: 1100, height: 702 },
};
