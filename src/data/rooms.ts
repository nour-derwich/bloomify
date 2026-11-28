// "Museum, room by room": the room list, catalogue thumbnails, and the few labels that belong to
// the room chrome rather than to the artist's own copy. Everything the artist says (story,
// commission steps, handle, reply time) still comes from content.ts and gallery.ts.
import thumbWildflower from "@/assets/images/museum/thumbs/wildflower-hour.webp";
import thumbRose from "@/assets/images/museum/thumbs/rose-magnolia.webp";
import thumbBlue from "@/assets/images/museum/thumbs/study-in-blue.webp";
import thumbTulip from "@/assets/images/museum/thumbs/quiet-tulip.webp";
import thumbCoastal from "@/assets/images/museum/thumbs/coastal-bloom.webp";
import thumbCommission from "@/assets/images/museum/thumbs/private-commission.webp";
import thumbCandle from "@/assets/images/museum/thumbs/candlelight-jar.webp";

export const ROOMS = [
  { id: "entrance", label: "Entrance" },
  { id: "gallery", label: "Gallery" },
  { id: "story", label: "Story" },
  { id: "studio", label: "Studio" },
  { id: "commissions", label: "Commissions" },
  { id: "contact", label: "Contact" },
] as const;

export type RoomId = (typeof ROOMS)[number]["id"];

export const roomIndex = (id: RoomId): number => ROOMS.findIndex((r) => r.id === id);

/**
 * Anchors the one-page site already published (see sitemap.txt / llms.txt) keep working:
 * `#top` opens the Entrance and `#about` opens the Story room.
 */
export const ROOM_ALIASES: Record<string, RoomId> = { top: "entrance", about: "story" };

/** 160×208 thumbnails for the catalogue strip, keyed by plate number (see gallery.ts). */
export const catalogueThumbs: Record<string, string> = {
  "No. 01": thumbWildflower,
  "No. 02": thumbRose,
  "No. 03": thumbBlue,
  "No. 04": thumbTulip,
  "No. 05": thumbCoastal,
  "No. 06": thumbCommission,
  "No. 07": thumbCandle,
};

/** Small labels that sit in the room chrome (not the artist's copy). */
export const roomChrome = {
  enterLabel: "Enter the gallery",
  storyLabel: "The Artist",
  commissionsLabel: "Commissions",
  commissionsHeading: "A painting made for you.",
  contactHeading: "Begin here.",
};
