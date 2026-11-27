import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArtImage, BRONZE_FRAME } from "@/components/FramedArt";
import { Tilt } from "@/components/Tilt";
import { Viewer } from "@/components/Viewer";
import { Eyebrow, H2 } from "@/components/ui";
import { SceneImage } from "@/components/SceneImage";
import { exhibitionWall, moodyRoom } from "@/data/museum";
import { galleryPieces, type GalleryPiece } from "@/data/gallery";
import { instagramHandle, instagramUrl } from "@/data/content";
import { EASE, fadeUp, revealVariants, staggerContainer, viewportOnce, type RevealKind } from "@/lib/motion";
import { useMedia } from "@/lib/useMedia";

/**
 * Hang plan: each work gets its own column span, vertical offset, reveal, and scroll depth,
 * so the wall reads as a curated hang rather than a grid. Pieces are placed by index.
 */
const HANG: { place: string; reveal: RevealKind; depth: number; tilt?: number; sizes: string }[] = [
  { place: "lg:col-start-1 lg:col-span-6", reveal: "wipeUp", depth: 0, tilt: 5, sizes: "(min-width:1024px) 560px, 90vw" },
  { place: "lg:col-start-8 lg:col-span-4 lg:mt-28", reveal: "rise", depth: 46, sizes: "(min-width:1024px) 360px, 90vw" },
  { place: "lg:col-start-2 lg:col-span-4 lg:mt-6", reveal: "wipeRight", depth: 30, sizes: "(min-width:1024px) 360px, 90vw" },
  { place: "lg:col-start-7 lg:col-span-5 lg:mt-20", reveal: "settle", depth: 0, tilt: -5, sizes: "(min-width:1024px) 450px, 90vw" },
  { place: "lg:col-start-1 lg:col-span-4", reveal: "wipeLeft", depth: -26, sizes: "(min-width:1024px) 360px, 90vw" },
  { place: "lg:col-start-6 lg:col-span-3 lg:mt-32", reveal: "rise", depth: 54, sizes: "(min-width:1024px) 270px, 90vw" },
  { place: "lg:col-start-9 lg:col-span-4 lg:mt-4", reveal: "wipeUp", depth: -34, sizes: "(min-width:1024px) 360px, 90vw" },
];

function Exhibit({
  piece,
  index,
  onOpen,
  hidden,
}: {
  piece: GalleryPiece;
  index: number;
  onOpen: (i: number) => void;
  hidden: boolean;
}) {
  const hang = HANG[index % HANG.length];
  const reduced = useReducedMotion() ?? false;
  const wide = useMedia("(min-width: 1024px)");
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const amp = reduced || !wide ? 0 : hang.depth;
  const y = useTransform(scrollYProgress, [0, 1], [amp, -amp]);
  const tiltAmp = reduced || !wide ? 0 : (hang.tilt ?? 0);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [tiltAmp, 0, -tiltAmp]);
  // The painting is "lit" while it's near the middle of the screen.
  const lit = useTransform(scrollYProgress, [0.12, 0.45, 0.6, 0.9], [0.15, 1, 1, 0.15]);

  // Alternate indentation on small screens so a single column still feels hung, not stacked.
  const mobileShift = index % 2 ? "max-lg:ml-auto max-lg:w-[88%]" : "max-lg:w-[92%]";

  return (
    <motion.div
      ref={ref}
      style={{ y, rotateY, transformPerspective: 1200 }}
      className={`group relative ${hang.place} ${mobileShift}`}
    >
      {/* Picture light behind the work, brightest while it's centred on screen and on hover. */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: lit }}
        className="pointer-events-none absolute -inset-x-[18%] -top-[16%] -bottom-[6%] -z-10"
      >
        <div
          className="h-full w-full opacity-70 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 50% 38%, rgba(255,226,170,0.13), rgba(255,226,170,0.04) 55%, transparent 75%)",
          }}
        />
      </motion.div>

      <motion.figure
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={staggerContainer(0.12, 0.05)}
        className="m-0"
      >
        <Tilt max={4} scale={1.015}>
          <motion.div layoutId={hidden ? undefined : `art-${piece.plateNo}`} className="relative">
            <button
              type="button"
              onClick={() => onOpen(index)}
              aria-label={`View ${piece.title} in the viewer`}
              className="block w-full cursor-zoom-in text-left"
            >
              <span
                className="block shadow-[0_30px_46px_-22px_rgba(0,0,0,0.8),0_6px_14px_-6px_rgba(0,0,0,0.5)]"
                style={{ background: BRONZE_FRAME, padding: 6 }}
              >
                <motion.span
                  variants={revealVariants(hang.reveal, reduced)}
                  className="block bg-atelier shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)]"
                >
                  <ArtImage picture={piece} sizes={hang.sizes} />
                </motion.span>
              </span>
            </button>
          </motion.div>
        </Tilt>

        <motion.figcaption variants={fadeUp(0.25, 12)} className="mt-5 flex items-baseline gap-3">
          <span className="font-label text-[10.5px] tracking-[0.2em] text-bronze uppercase">{piece.plateNo}</span>
          <span className="font-display text-lg text-parchment italic">{piece.title}</span>
          <span className="ml-auto font-label text-[10px] tracking-[0.14em] text-taupe uppercase">{piece.medium}</span>
        </motion.figcaption>
      </motion.figure>
    </motion.div>
  );
}

/** Full-bleed museum photograph that drifts slightly slower than the page and unveils on entry. */
function Band({
  scene,
  className,
  imgClassName = "",
  children,
}: {
  scene: typeof exhibitionWall;
  className: string;
  imgClassName?: string;
  children?: ReactNode;
}) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -50, reduced ? 0 : 50]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={{ y }}
        className="absolute -inset-y-[60px] inset-x-0"
      >
        <SceneImage scene={scene} className={`h-full w-full object-cover ${imgClassName}`} />
      </motion.div>
      {children}
    </div>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<number | null>(null);
  const reduced = useReducedMotion() ?? false;

  const open = (i: number) => {
    setOrigin(i);
    setActive(i);
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-atelier pb-48 text-parchment">
      {/* Wall wash + grain-free depth: a soft pool of light from above, as in a lit gallery. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(182,154,101,0.10), transparent 70%), linear-gradient(180deg, #1d1a15 0%, #191713 40%, #15130f 100%)",
        }}
      />

      {/* Gallery threshold: the exhibition wall, then the title over its lower half. */}
      <Band scene={exhibitionWall} className="h-[78svh] min-h-[520px] max-h-[760px]" imgClassName="object-[50%_35%] brightness-[0.78]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #191713 0%, rgba(25,23,19,0.35) 22%, rgba(25,23,19,0.25) 38%, rgba(25,23,19,0.88) 74%, #191713 100%)",
          }}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.14)}
          className="relative mx-auto flex h-full max-w-295 flex-col justify-end px-6 pb-14 sm:px-8"
        >
          <Eyebrow>The Collection</Eyebrow>
          <motion.h2
            variants={fadeUp()}
            className={`mt-5 max-w-3xl ${H2}`}
          >
            Step into <span className="text-bronze italic">the collection.</span>
          </motion.h2>
          <motion.p variants={fadeUp()} className="mt-5 max-w-lg font-body text-xl leading-[1.6] text-parchment/75">
            A small selection of recent work — florals, portrait studies, and pieces made for private
            collectors. Select any painting to step closer.
          </motion.p>
        </motion.div>
      </Band>

      <div className="relative mx-auto max-w-295 px-6 pt-24 sm:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-12 lg:gap-y-24">
          {galleryPieces.slice(0, 4).map((piece, i) => (
            <Exhibit key={piece.plateNo} piece={piece} index={i} onOpen={open} hidden={active !== null && origin !== i} />
          ))}
        </div>
      </div>

      {/* Second room: a pause between the two halves of the hang. */}
      <Band scene={moodyRoom} className="my-28 h-[56svh] min-h-[360px] max-h-[560px]" imgClassName="object-[50%_45%] brightness-[0.7]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #191713 0%, rgba(25,23,19,0.25) 25%, rgba(25,23,19,0.25) 75%, #191713 100%), linear-gradient(90deg, rgba(25,23,19,0.55), transparent 50%)",
          }}
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto flex h-full max-w-295 items-end px-6 pb-10 font-label text-[11px] tracking-[0.32em] text-parchment/80 uppercase sm:px-8"
        >
          <span className="mr-4 text-bronze">Room II</span>
        </motion.p>
      </Band>

      <div className="relative mx-auto max-w-295 px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-12 lg:gap-y-24">
          {galleryPieces.slice(4).map((piece, j) => {
            const i = j + 4;
            return <Exhibit key={piece.plateNo} piece={piece} index={i} onOpen={open} hidden={active !== null && origin !== i} />;
          })}
        </div>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp()}
          className="mt-28 text-center font-body text-base text-parchment/60 italic"
        >
          The full collection is kept on{" "}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="border-b border-bronze text-bronze not-italic transition-opacity hover:opacity-70"
          >
            @{instagramHandle}
          </a>
        </motion.p>
      </div>

      {/* Lights up into the next (paper-coloured) section instead of a hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-atelier-2"
      />

      <Viewer
        pieces={galleryPieces}
        active={active}
        origin={origin}
        reduced={reduced}
        onChange={setActive}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
