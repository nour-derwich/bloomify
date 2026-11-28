// Full-size images (JPEG, re-encoded ~82q, longest edge capped 1400px) + WebP twins.
import aboutArtistAtWorkJpg from "@/assets/images/about-artist-at-work.jpg";
import aboutArtistAtWorkWebp from "@/assets/images/about-artist-at-work.webp";
import galleryRoseMagnoliaJpg from "@/assets/images/gallery-rose-magnolia.jpg";
import galleryRoseMagnoliaWebp from "@/assets/images/gallery-rose-magnolia.webp";
import galleryWildflowerHourJpg from "@/assets/images/gallery-wildflower-hour.jpg";
import galleryWildflowerHourWebp from "@/assets/images/gallery-wildflower-hour.webp";
import galleryQuietTulipJpg from "@/assets/images/gallery-quiet-tulip.jpg";
import galleryQuietTulipWebp from "@/assets/images/gallery-quiet-tulip.webp";
import galleryCliffsideBloomJpg from "@/assets/images/gallery-cliffside-bloom.jpg";
import galleryCliffsideBloomWebp from "@/assets/images/gallery-cliffside-bloom.webp";
import galleryNo10BackViewJpg from "@/assets/images/gallery-no10-backview.jpg";
import galleryNo10BackViewWebp from "@/assets/images/gallery-no10-backview.webp";
import gallerySweetheartSetJpg from "@/assets/images/gallery-sweetheart-set.jpg";
import gallerySweetheartSetWebp from "@/assets/images/gallery-sweetheart-set.webp";
import galleryCandleJarJpg from "@/assets/images/gallery-candle-jar.jpg";
import galleryCandleJarWebp from "@/assets/images/gallery-candle-jar.webp";
import processPaletteDetailJpg from "@/assets/images/process-palette-detail.jpg";
import processPaletteDetailWebp from "@/assets/images/process-palette-detail.webp";
import processEyeDetailJpg from "@/assets/images/process-eye-detail.jpg";
import processEyeDetailWebp from "@/assets/images/process-eye-detail.webp";

import { collectionPieces } from "@/data/collection";

export interface Picture {
  src: string;
  srcWebp: string;
  width: number;
  height: number;
  alt: string;
}

export const storyPhoto: Picture = {
  src: aboutArtistAtWorkJpg,
  srcWebp: aboutArtistAtWorkWebp,
  width: 736,
  height: 920,
  alt: "Rania Derouich's hand holding a fine brush, mid-stroke, above a canvas in her studio.",
};

export interface GalleryPiece extends Picture {
  plateNo: string;
  title: string;
  medium: string;
}

const originalPieces: GalleryPiece[] = [
  {
    src: galleryWildflowerHourJpg,
    srcWebp: galleryWildflowerHourWebp,
    width: 736,
    height: 920,
    alt: "Wide acrylic painting of a wildflower meadow at dusk, with butterflies rising against a pink and gold sky.",
    plateNo: "No. 01",
    title: "Wildflower Field",
    medium: "Acrylic on Canvas",
  },
  {
    src: galleryRoseMagnoliaJpg,
    srcWebp: galleryRoseMagnoliaWebp,
    width: 955,
    height: 1291,
    alt: "Still life oil painting of a deep red rose and two pink magnolia blooms in a blue glass vase, signed Rania Derouich.",
    plateNo: "No. 02",
    title: "Rose & Magnolia",
    medium: "Oil on Canvas",
  },
  {
    src: processEyeDetailJpg,
    srcWebp: processEyeDetailWebp,
    width: 736,
    height: 981,
    alt: "Close-up of a fine blue-toned eye being painted on canvas, mid-brushstroke.",
    plateNo: "No. 03",
    title: "Study in Blue",
    medium: "Oil, In Progress",
  },
  {
    src: galleryQuietTulipJpg,
    srcWebp: galleryQuietTulipWebp,
    width: 735,
    height: 932,
    alt: "Modern flat-colour painting of a single cream tulip against a dusty pink background with abstract ribbon shapes.",
    plateNo: "No. 04",
    title: "Quiet Tulip",
    medium: "Acrylic on Canvas",
  },
  {
    src: galleryCliffsideBloomJpg,
    srcWebp: galleryCliffsideBloomWebp,
    width: 736,
    height: 981,
    alt: "Small square painting of pink bougainvillea over a pale blue sky with birds in flight.",
    plateNo: "No. 05",
    title: "Coastal Bloom",
    medium: "Acrylic, Miniature",
  },
  {
    src: galleryNo10BackViewJpg,
    srcWebp: galleryNo10BackViewWebp,
    width: 736,
    height: 981,
    alt: "Miniature custom portrait on a mini easel, painted from behind, of a footballer in a number ten jersey.",
    plateNo: "No. 06",
    title: "Private Commission",
    medium: "Acrylic, Miniature",
  },
  {
    src: galleryCandleJarJpg,
    srcWebp: galleryCandleJarWebp,
    width: 1120,
    height: 1400,
    alt: "Still life oil painting of a lit candle in a glass jar, displayed on a wooden desk.",
    plateNo: "No. 07",
    title: "Candlelight Jar",
    medium: "Oil on Canvas",
  },
];

/** The original seven works, then the newer collection (data/collection.json), in order. */
export const galleryPieces: GalleryPiece[] = [...originalPieces, ...collectionPieces(originalPieces.length + 1)];

export interface InstagramPost {
  src: string;
  srcWebp: string;
  width: number;
  height: number;
  alt: string;
  label: string;
}

export const instagramPosts: InstagramPost[] = [
  {
    src: galleryQuietTulipJpg,
    srcWebp: galleryQuietTulipWebp,
    width: 735,
    height: 932,
    alt: "Modern flat-colour painting of a single cream tulip.",
    label: "Quiet Tulip painting",
  },
  {
    src: gallerySweetheartSetJpg,
    srcWebp: gallerySweetheartSetWebp,
    width: 675,
    height: 1200,
    alt: "Set of four small custom canvases with love, heart, and bow motifs.",
    label: "Sweetheart custom canvas set",
  },
  {
    src: galleryCliffsideBloomJpg,
    srcWebp: galleryCliffsideBloomWebp,
    width: 736,
    height: 981,
    alt: "Small square painting of pink bougainvillea over a pale blue sky.",
    label: "Coastal Bloom painting",
  },
  {
    src: processPaletteDetailJpg,
    srcWebp: processPaletteDetailWebp,
    width: 736,
    height: 1312,
    alt: "Brush blending pink and lavender paint on a palette.",
    label: "mixing paint on the palette",
  },
  {
    src: processEyeDetailJpg,
    srcWebp: processEyeDetailWebp,
    width: 736,
    height: 981,
    alt: "Close-up of a fine blue-toned eye being painted on canvas.",
    label: "painting a fine detail in blue",
  },
];

/** Small detail shot layered over the story photo. */
export const storyDetail: Picture = {
  src: processPaletteDetailJpg,
  srcWebp: processPaletteDetailWebp,
  width: 736,
  height: 1312,
  alt: "Brush blending pink and lavender paint on a palette.",
};
