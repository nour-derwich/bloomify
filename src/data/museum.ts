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
