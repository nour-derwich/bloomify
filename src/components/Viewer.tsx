import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRONZE_FRAME } from "@/components/FramedArt";
import { LINK } from "@/components/ui";
import { EASE } from "@/lib/motion";
import type { GalleryPiece } from "@/data/gallery";

interface ViewerProps {
  pieces: GalleryPiece[];
  active: number | null;
  /** Index of the painting that was clicked — the only one that flies in from the wall. */
  origin: number | null;
  reduced: boolean;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen viewing room. The clicked painting lifts off the wall and glides to the centre
 * (shared-layout transition), the room goes dark, and the label fades in. Previous/next,
 * arrow keys, swipe, Escape, backdrop click and the close button all work; focus is trapped
 * while open and returned to the painting afterwards.
 */
export function Viewer(props: ViewerProps) {
  return <AnimatePresence>{props.active !== null && <Room key="room" {...props} active={props.active} />}</AnimatePresence>;
}

function Room({ pieces, active, origin, reduced, onChange, onClose }: ViewerProps & { active: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(1);
  const [moved, setMoved] = useState(false);
  const piece = pieces[active];
  const ratio = piece.width / piece.height;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setMoved(true);
      onChange((active + step + pieces.length) % pieces.length);
    },
    [active, onChange, pieces.length],
  );

  // Body scroll lock + focus management.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && rootRef.current) {
        const focusable = rootRef.current.querySelectorAll<HTMLElement>("button, [href]");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const flies = !moved && active === origin;
  const slide = reduced ? 0 : 36;

  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.title} — artwork viewer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPanEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 70 && Math.abs(info.offset.y) < 60) go(info.offset.x < 0 ? 1 : -1);
      }}
      className="fixed inset-0 z-[70] flex touch-pan-y flex-col overflow-y-auto bg-[#0a0806] text-parchment"
    >
      {/* A single pool of light on the viewing wall. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 42%, rgba(255,226,170,0.09), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10" onClick={(e) => e.stopPropagation()}>
        <p className="font-label text-[11px] tracking-[0.3em] text-taupe uppercase" aria-live="polite">
          <span className="text-bronze">{String(active + 1).padStart(2, "0")}</span> / {String(pieces.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="group flex h-11 items-center gap-3 px-2 font-label text-[11px] tracking-[0.24em] text-parchment uppercase"
        >
          <span className="hidden sm:inline opacity-70 transition-opacity group-hover:opacity-100">Close</span>
          <span aria-hidden="true" className="relative block h-5 w-5 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transition-none">
            <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
            <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-10 lg:flex-row lg:gap-20"
      >
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={piece.plateNo}
            layoutId={flies ? `art-${piece.plateNo}` : undefined}
            custom={dir}
            initial={flies ? false : { opacity: 0, x: dir * slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * slide, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: EASE, layout: { duration: 0.65, ease: EASE } }}
            style={{ ["--r" as string]: ratio, aspectRatio: ratio }}
            className="relative h-[min(50svh,calc(88vw/var(--r)))] shrink-0 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.9)] lg:h-[min(76svh,calc(46vw/var(--r)))]"
          >
            <div className="h-full w-full" style={{ background: BRONZE_FRAME, padding: 9 }}>
              <picture>
                <source srcSet={piece.srcWebp} type="image/webp" />
                <img
                  src={piece.src}
                  alt={piece.alt}
                  width={piece.width}
                  height={piece.height}
                  decoding="async"
                  className="block h-full w-full object-contain shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)]"
                />
              </picture>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="w-full max-w-sm shrink-0 lg:w-80" onClick={(e) => e.stopPropagation()}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={piece.plateNo}
              initial={{ opacity: 0, y: reduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: flies ? 0.35 : 0.1 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <p className="font-label text-[11px] tracking-[0.3em] text-bronze uppercase">{piece.plateNo}</p>
              <h2 className="mt-3 font-display text-[clamp(28px,3vw,40px)] leading-[1.1] font-medium text-parchment italic">
                {piece.title}
              </h2>
              <p className="mt-3 font-label text-[11px] tracking-[0.2em] text-taupe uppercase">{piece.medium}</p>
              <span aria-hidden="true" className="my-6 block h-px w-12 bg-bronze/60" />
              <p className="font-body text-lg leading-[1.6] text-parchment/70">{piece.alt}</p>
              <a
                href="#commissions"
                onClick={onClose}
                className={`${LINK} mt-6`}
              >
                Commission something similar
              </a>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex items-center gap-3">
            <NavButton label="Previous painting" onClick={() => go(-1)}>
              ←
            </NavButton>
            <NavButton label="Next painting" onClick={() => go(1)}>
              →
            </NavButton>
            <span className="ml-3 hidden font-label text-[10px] tracking-[0.2em] text-taupe/70 uppercase lg:inline">
              ← → to browse · Esc to close
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center border border-bronze/40 text-lg text-parchment transition-[background-color,border-color,transform] duration-300 hover:border-bronze hover:bg-bronze/10 active:scale-95"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
