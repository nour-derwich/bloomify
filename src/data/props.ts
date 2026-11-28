// Studio props: transparent cut-outs that stand in the rooms as scenery. Purely decorative (they
// are rendered with an empty alt), kept apart from gallery.ts, which holds only the artist's works.
import bust from "@/assets/images/museum/props/bust.webp";
import vase from "@/assets/images/museum/props/vase.webp";
import easel from "@/assets/images/museum/props/easel.webp";
import stool from "@/assets/images/museum/props/stool.webp";
import artStudioStillLife from "@/assets/images/museum/props/art-studio-still-life.webp";
import gardenStillLife from "@/assets/images/museum/props/garden-still-life.webp";
import deskStillLife from "@/assets/images/museum/props/desk-still-life.webp";
import compositionStillLife from "@/assets/images/museum/props/composition-still-life.webp";

export interface PropImage {
  src: string;
  /** Intrinsic size; sets the aspect ratio. */
  width: number;
  height: number;
}

export const props = {
  /** Marble bust with a laurel wreath, on a square plinth. */
  bust: { src: bust, width: 391, height: 640 },
  /** Baby's-breath in a tall glass vase tied with twine. */
  vase: { src: vase, width: 329, height: 500 },
  /** Easel holding a floral oil painting, palette and cloth hanging from it. */
  easel: { src: easel, width: 332, height: 720 },
  /** Paint-splattered stool with palette, brush jar and cloth. */
  stool: { src: stool, width: 464, height: 600 },
  /** Small bust, books, brush jar, palette and ivy. */
  artStudioStillLife: { src: artStudioStillLife, width: 720, height: 460 },
  /** Bust, white flowers in a jar, ivy, books, brushes and palette. */
  gardenStillLife: { src: gardenStillLife, width: 720, height: 484 },
  /** Ivy, books, brushes in a jar and a palette. */
  deskStillLife: { src: deskStillLife, width: 720, height: 484 },
  /** Bust, peony and white flowers, books, brushes, palette and ivy. */
  compositionStillLife: { src: compositionStillLife, width: 720, height: 497 },
} satisfies Record<string, PropImage>;
