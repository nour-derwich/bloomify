import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { GalleryPiece } from "@/data/gallery";

/**
 * A painting shown large over everything, as a dialog. A tap anywhere, the close button or Esc (see
 * MuseumApp) closes it, and focus goes back to whatever opened it (the painting on the wall).
 */
export function Lightbox({ piece, onClose }: { piece: GalleryPiece; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = performance.now();
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus?.({ preventScroll: true });
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.plateNo}, ${piece.title}, enlarged`}
      onClick={() => {
        // The click that follows the tap which opened this must not close it again.
        if (performance.now() - openedAt.current > 450) onClose();
      }}
      onKeyDown={(e) => {
        // The close button is the only focusable thing here: keep Tab on it.
        if (e.key === "Tab") e.preventDefault();
      }}
      className="fixed inset-0 z-[60] grid cursor-zoom-out content-center place-items-center gap-3.5 bg-[#120a05f2]"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-[calc(14px+env(safe-area-inset-top,0px))] right-[4vw] grid size-12 place-items-center text-[34px] leading-none text-ivory"
      >
        <span aria-hidden="true">×</span>
      </button>
      <picture>
        <source srcSet={piece.srcWebp} type="image/webp" />
        <img
          src={piece.src}
          alt={piece.alt}
          width={piece.width}
          height={piece.height}
          draggable={false}
          style={{ aspectRatio: piece.width / piece.height }}
          className="h-[80svh] max-w-[92vw] object-contain"
        />
      </picture>
      <p className="font-body text-lg text-ivory italic">
        {piece.plateNo} — {piece.title}
        {piece.medium ? `, ${piece.medium}` : ""}
      </p>
    </div>,
    document.body,
  );
}
