import { useEffect, useRef, type CSSProperties, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { galleryPieces, type GalleryPiece } from "@/data/gallery";
import { exhibitionWall } from "@/data/museum";
import { catalogueThumbs } from "@/data/rooms";
import { LABEL, Room } from "@/components/museum/Room";
import { Prop } from "@/components/museum/Prop";
import { props } from "@/data/props";

const GOLD_FRAME = "linear-gradient(135deg,#e0c46e,#8a6b14 55%,#c9a227)";
const EASE = [0.2, 0.7, 0.2, 1] as const;

const ratio = (p: GalleryPiece) => p.width / p.height;

function PieceImage({ piece, className, sizes }: { piece: GalleryPiece; className: string; sizes?: string }) {
  return (
    <picture>
      <source srcSet={piece.srcWebp} type="image/webp" sizes={sizes} />
      <img
        src={piece.src}
        alt={piece.alt}
        width={piece.width}
        height={piece.height}
        sizes={sizes}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  );
}

/** The painting at full size over everything, as a dialog: Esc, a click, or the button closes it. */
function Enlarged({ piece, onClose }: { piece: GalleryPiece; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.plateNo}, ${piece.title}, enlarged`}
      onClick={onClose}
      onKeyDown={(e) => {
        // Only the close button is focusable here: keep Tab on it.
        if (e.key === "Tab") e.preventDefault();
      }}
      className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-noir/95 p-[5vh_5vw]"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close enlarged view"
        onClick={onClose}
        className="absolute top-[max(16px,env(safe-area-inset-top))] right-[4vw] grid size-11 place-items-center rounded-full border border-gold text-2xl text-ivory transition-colors duration-300 hover:bg-gold/20 motion-reduce:transition-none"
      >
        <span aria-hidden="true">×</span>
      </button>
      <div className="p-3 shadow-[0_50px_80px_-20px_#000]" style={{ background: GOLD_FRAME }}>
        <PieceImage piece={piece} className="block h-auto max-h-[calc(90vh-24px)] w-auto max-w-[calc(90vw-24px)]" />
      </div>
    </div>,
    document.body,
  );
}

interface GalleryRoomProps {
  active: boolean;
  warm: boolean;
  index: number;
  onIndex: (i: number) => void;
  zoom: boolean;
  onZoom: (open: boolean) => void;
}

/**
 * Room 2. One painting at a time in a gold frame at its real proportions, with a wall label.
 * Previous/next buttons (they loop), ←/→ (handled in MuseumApp; they walk on into the next room at
 * either end), swipe, a thumbnail catalogue, and click-to-enlarge.
 */
export function GalleryRoom({ active, warm, index, onIndex, zoom, onZoom }: GalleryRoomProps) {
  const reduced = useReducedMotion() ?? false;
  const n = galleryPieces.length;
  const piece = galleryPieces[index];
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Fetch the neighbouring paintings ahead of time so stepping through never shows an empty frame.
  useEffect(() => {
    if (!active) return;
    for (const d of [1, -1]) {
      const img = new Image();
      img.src = galleryPieces[(index + d + n) % n].srcWebp;
    }
  }, [active, index, n]);

  const step = (d: number) => onIndex((index + d + n) % n);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const s = touch.current;
    touch.current = null;
    if (!s || zoom) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    // A deliberate sideways swipe only; vertical drags scroll the room.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  return (
    <Room
      id="gallery"
      labelledBy="gallery-title"
      active={active}
      blocked={zoom}
      warm={warm}
      backdrop={{
        src: exhibitionWall.webp,
        fallback: exhibitionWall.src,
        srcMobile: exhibitionWall.webpSm,
        width: exhibitionWall.width,
        height: exhibitionWall.height,
      }}
      shade="#12140fd0"
      scenery={
        <>
          <Prop image={props.easel} active={active} className="bottom-[9vh] left-[1.5vw] w-[11vw] max-[820px]:hidden" />
          <Prop image={props.bust} active={active} delay={0.6} className="right-[3vw] bottom-[9vh] w-[11vw] max-[820px]:hidden" />
        </>
      }
    >
      <h2 id="gallery-title" className="sr-only">
        Gallery
      </h2>
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="grid min-h-full touch-pan-y grid-cols-[1fr_minmax(240px,320px)] items-center gap-[4vw] max-[820px]:grid-cols-1 max-[820px]:gap-5"
      >
        {/* The frame, hung on the wall. */}
        <div className="grid h-[var(--stage)] place-items-center [--stage:min(68vh,720px)] max-[820px]:[--stage:46vh]">
          <button
            type="button"
            aria-label={`Enlarge ${piece.title}`}
            aria-haspopup="dialog"
            onClick={() => onZoom(true)}
            className="block h-[var(--stage)] max-w-full cursor-zoom-in p-3 shadow-[0_50px_80px_-20px_#000,0_0_140px_-20px_#e0c46e66]"
            style={{ background: GOLD_FRAME }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={piece.plateNo}
                initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: reduced ? 0 : 0.45, ease: EASE } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: reduced ? 0 : 0.25 } }}
                style={{ aspectRatio: ratio(piece) } as CSSProperties}
                className="block h-[calc(var(--stage)-24px)] max-w-full"
              >
                <PieceImage piece={piece} sizes="(max-width: 820px) 80vw, 40vw" className="h-full w-full object-cover" />
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <div>
          {/* The wall label. */}
          <div aria-live="polite" className="border border-gold/35 bg-noir/90 p-7 backdrop-blur-[6px] max-[820px]:p-5">
            <p className={LABEL}>{piece.plateNo}</p>
            <h3 className="my-2.5 font-body text-[38px] leading-none font-normal tracking-[-0.02em] max-[820px]:text-[30px]">{piece.title}</h3>
            <p className="font-body text-lg leading-[normal] text-[#cdbf9f] italic">{piece.medium}</p>
            <div className="mt-5 flex items-center gap-2.5 font-label text-[11px] leading-[normal] tracking-[0.2em]">
              <button
                type="button"
                aria-label="Previous work"
                onClick={() => step(-1)}
                className="size-[46px] rounded-full border border-gold text-xl transition-colors duration-300 hover:bg-gold/20 motion-reduce:transition-none"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Next work"
                onClick={() => step(1)}
                className="size-[46px] rounded-full border border-gold text-xl transition-colors duration-300 hover:bg-gold/20 motion-reduce:transition-none"
              >
                <span aria-hidden="true">→</span>
              </button>
              <span aria-hidden="true">
                {index + 1} / {n}
              </span>
            </div>
          </div>

          {/* The catalogue. */}
          <ul aria-label="Catalogue" className="mt-5 flex flex-wrap gap-2">
            {galleryPieces.map((p, i) => (
              <li key={p.plateNo}>
                <button
                  type="button"
                  aria-label={`${p.plateNo}, ${p.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => onIndex(i)}
                  className="block h-[52px] w-10 overflow-hidden border border-white/20 opacity-55 transition-[opacity,border-color] duration-300 aria-[current=true]:border-gold-soft aria-[current=true]:opacity-100 motion-reduce:transition-none"
                >
                  <img
                    src={catalogueThumbs[p.plateNo]}
                    alt={p.alt}
                    width={80}
                    height={104}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                  {/* Real text for every work, so the whole catalogue is readable in the page. */}
                  <span className="sr-only">
                    {p.plateNo} · {p.title} · {p.medium}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {zoom && active && <Enlarged piece={piece} onClose={() => onZoom(false)} />}
    </Room>
  );
}
